import { ALLERGY_LIST, CHEONGJU_MID_SCHOOL_INFO, getMockMealData } from './mockData.js';

// App State Management
const state = {
  currentDate: new Date(),
  apiKey: localStorage.getItem('neis_api_key') || '',
  selectedAllergies: JSON.parse(localStorage.getItem('selected_allergies') || '[]'),
  filterMode: localStorage.getItem('allergy_filter_mode') || 'highlight', // 'highlight' | 'hide'
  activeMealType: '중식', // '조식' | '중식' | '석식'
  currentMealData: null,
  isDemoMode: true,
  theme: localStorage.getItem('app_theme') || 'dark'
};

// Elements
const el = {
  currentDateText: document.getElementById('currentDateText'),
  dayBadge: document.getElementById('dayBadge'),
  datePicker: document.getElementById('datePicker'),
  prevDayBtn: document.getElementById('prevDayBtn'),
  nextDayBtn: document.getElementById('nextDayBtn'),
  todayBtn: document.getElementById('todayBtn'),
  apiStatusPill: document.getElementById('apiStatusPill'),
  apiStatusText: document.getElementById('apiStatusText'),
  allergyGrid: document.getElementById('allergyGrid'),
  activeAllergyCount: document.getElementById('activeAllergyCount'),
  clearAllergiesBtn: document.getElementById('clearAllergiesBtn'),
  selectAllergiesBtn: document.getElementById('selectAllergiesBtn'),
  modeHighlightBtn: document.getElementById('modeHighlightBtn'),
  modeHideBtn: document.getElementById('modeHideBtn'),
  mealCardContainer: document.getElementById('mealCardContainer'),
  settingsModal: document.getElementById('settingsModal'),
  openSettingsBtn: document.getElementById('openSettingsBtn'),
  closeSettingsBtn: document.getElementById('closeSettingsBtn'),
  apiKeyInput: document.getElementById('apiKeyInput'),
  saveSettingsBtn: document.getElementById('saveSettingsBtn'),
  testApiBtn: document.getElementById('testApiBtn'),
  nutritionModal: document.getElementById('nutritionModal'),
  closeNutritionBtn: document.getElementById('closeNutritionBtn'),
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  toast: document.getElementById('toast')
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(state.theme);
  renderAllergyChips();
  setupEventListeners();
  updateDateDisplay();
  fetchMealData();
});

// Theme Management
function applyTheme(theme) {
  state.theme = theme;
  localStorage.setItem('app_theme', theme);
  if (theme === 'light') {
    document.body.classList.add('light-theme');
    el.themeToggleBtn.innerHTML = '🌙';
  } else {
    document.body.classList.remove('light-theme');
    el.themeToggleBtn.innerHTML = '☀️';
  }
}

// Date Helpers
function formatDateToYYYYMMDD(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}${m}${d}`;
}

function formatDateToReadable(date) {
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const dayStr = days[date.getDay()];
  return `${y}년 ${m}월 ${d}일 (${dayStr})`;
}

function updateDateDisplay() {
  el.currentDateText.textContent = formatDateToReadable(state.currentDate);
  const dayOfWeek = state.currentDate.getDay();
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
  
  el.dayBadge.textContent = isWeekend ? '주말' : '평일';
  el.dayBadge.className = `day-badge ${isWeekend ? 'weekend' : 'weekday'}`;
  
  // Format for date picker input (YYYY-MM-DD)
  const y = state.currentDate.getFullYear();
  const m = String(state.currentDate.getMonth() + 1).padStart(2, '0');
  const d = String(state.currentDate.getDate()).padStart(2, '0');
  el.datePicker.value = `${y}-${m}-${d}`;
}

// Render Allergy Filter Chips
function renderAllergyChips() {
  el.allergyGrid.innerHTML = '';
  ALLERGY_LIST.forEach(allergy => {
    const isSelected = state.selectedAllergies.includes(allergy.id);
    const chip = document.createElement('div');
    chip.className = `allergy-chip ${isSelected ? 'selected' : ''}`;
    chip.innerHTML = `
      <span class="emoji">${allergy.emoji}</span>
      <span class="name">${allergy.name}</span>
    `;
    chip.addEventListener('click', () => toggleAllergy(allergy.id));
    el.allergyGrid.appendChild(chip);
  });

  el.activeAllergyCount.textContent = `${state.selectedAllergies.length}개 선택됨`;

  // Update filter mode buttons UI
  if (state.filterMode === 'highlight') {
    el.modeHighlightBtn.classList.add('active');
    el.modeHideBtn.classList.remove('active');
  } else {
    el.modeHideBtn.classList.add('active');
    el.modeHighlightBtn.classList.add('active');
    el.modeHideBtn.classList.add('active');
    el.modeHighlightBtn.classList.remove('active');
  }
}

function toggleAllergy(allergyId) {
  if (state.selectedAllergies.includes(allergyId)) {
    state.selectedAllergies = state.selectedAllergies.filter(id => id !== allergyId);
  } else {
    state.selectedAllergies.push(allergyId);
  }
  localStorage.setItem('selected_allergies', JSON.stringify(state.selectedAllergies));
  renderAllergyChips();
  if (state.currentMealData) {
    renderMealCard(state.currentMealData);
  }
}

// Event Listeners Setup
function setupEventListeners() {
  // Navigation
  el.prevDayBtn.addEventListener('click', () => {
    state.currentDate.setDate(state.currentDate.getDate() - 1);
    updateDateDisplay();
    fetchMealData();
  });

  el.nextDayBtn.addEventListener('click', () => {
    state.currentDate.setDate(state.currentDate.getDate() + 1);
    updateDateDisplay();
    fetchMealData();
  });

  el.todayBtn.addEventListener('click', () => {
    state.currentDate = new Date();
    updateDateDisplay();
    fetchMealData();
  });

  el.datePicker.addEventListener('change', (e) => {
    if (e.target.value) {
      state.currentDate = new Date(e.target.value);
      updateDateDisplay();
      fetchMealData();
    }
  });

  // Allergy Controls
  el.clearAllergiesBtn.addEventListener('click', () => {
    state.selectedAllergies = [];
    localStorage.setItem('selected_allergies', JSON.stringify([]));
    renderAllergyChips();
    if (state.currentMealData) renderMealCard(state.currentMealData);
  });

  el.selectAllergiesBtn.addEventListener('click', () => {
    state.selectedAllergies = ALLERGY_LIST.map(a => a.id);
    localStorage.setItem('selected_allergies', JSON.stringify(state.selectedAllergies));
    renderAllergyChips();
    if (state.currentMealData) renderMealCard(state.currentMealData);
  });

  el.modeHighlightBtn.addEventListener('click', () => {
    state.filterMode = 'highlight';
    localStorage.setItem('allergy_filter_mode', 'highlight');
    renderAllergyChips();
    if (state.currentMealData) renderMealCard(state.currentMealData);
  });

  el.modeHideBtn.addEventListener('click', () => {
    state.filterMode = 'hide';
    localStorage.setItem('allergy_filter_mode', 'hide');
    renderAllergyChips();
    if (state.currentMealData) renderMealCard(state.currentMealData);
  });

  // Settings Modal
  el.openSettingsBtn.addEventListener('click', () => {
    el.apiKeyInput.value = state.apiKey;
    el.settingsModal.classList.add('active');
  });

  el.closeSettingsBtn.addEventListener('click', () => {
    el.settingsModal.classList.remove('active');
  });

  el.apiStatusPill.addEventListener('click', () => {
    el.apiKeyInput.value = state.apiKey;
    el.settingsModal.classList.add('active');
  });

  el.saveSettingsBtn.addEventListener('click', () => {
    state.apiKey = el.apiKeyInput.value.trim();
    localStorage.setItem('neis_api_key', state.apiKey);
    el.settingsModal.classList.remove('active');
    showToast('나이스 API 키가 저장되었습니다.');
    fetchMealData();
  });

  el.testApiBtn.addEventListener('click', async () => {
    const keyToTest = el.apiKeyInput.value.trim();
    if (!keyToTest) {
      showToast('API 키를 입력해주세요.');
      return;
    }
    const dateStr = formatDateToYYYYMMDD(state.currentDate);
    const testUrl = `https://open.neis.go.kr/hub/mealServiceDietInfo?KEY=${keyToTest}&Type=json&ATPT_OFCDC_SC_CODE=M10&SD_SCHUL_CODE=8000047&MLSV_YMD=${dateStr}`;
    
    try {
      const res = await fetch(testUrl);
      const data = await res.json();
      if (data.mealServiceDietInfo || data.RESULT?.CODE === 'INFO-200') {
        showToast('✅ 나이스 API 키 연동 성공!');
      } else if (data.RESULT) {
        showToast(`❌ API 오류: ${data.RESULT.MESSAGE}`);
      } else {
        showToast('✅ API 연결 확인됨');
      }
    } catch (err) {
      showToast('⚠️ CORS 또는 네트워크 통신 오류. 키를 확인하세요.');
    }
  });

  // Nutrition Modal Close
  el.closeNutritionBtn.addEventListener('click', () => {
    el.nutritionModal.classList.remove('active');
  });

  // Theme Toggle
  el.themeToggleBtn.addEventListener('click', () => {
    const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });
}

// Toast Helper
function showToast(message) {
  el.toast.textContent = message;
  el.toast.classList.add('show');
  setTimeout(() => {
    el.toast.classList.remove('show');
  }, 3000);
}

// NEIS API Meal Data Retrieval
async function fetchMealData() {
  const dateStr = formatDateToYYYYMMDD(state.currentDate);
  el.mealCardContainer.innerHTML = `
    <div class="state-container">
      <div class="state-icon">🍱</div>
      <div class="state-title">청주중학교 급식 정보를 불러오는 중...</div>
      <div class="state-desc">${formatDateToReadable(state.currentDate)}</div>
    </div>
  `;

  let responseData = null;

  if (state.apiKey) {
    const apiUrl = `https://open.neis.go.kr/hub/mealServiceDietInfo?KEY=${state.apiKey}&Type=json&pIndex=1&pSize=10&ATPT_OFCDC_SC_CODE=M10&SD_SCHUL_CODE=8000047&MLSV_YMD=${dateStr}`;
    try {
      const res = await fetch(apiUrl);
      if (res.ok) {
        const json = await res.json();
        if (json.mealServiceDietInfo) {
          responseData = json;
          state.isDemoMode = false;
        }
      }
    } catch (e) {
      console.warn('NEIS API fetch failed, falling back to mock data.', e);
    }
  }

  // Fallback to Cheongju Middle School Mock Data if API fails or Key absent
  if (!responseData) {
    responseData = getMockMealData(dateStr);
    state.isDemoMode = true;
  }

  updateApiStatusUI();
  state.currentMealData = responseData;
  renderMealCard(responseData);
}

function updateApiStatusUI() {
  if (!state.isDemoMode) {
    el.apiStatusPill.className = 'api-status-pill connected';
    el.apiStatusText.textContent = 'NEIS API 연동됨';
  } else {
    el.apiStatusPill.className = 'api-status-pill demo';
    el.apiStatusText.textContent = state.apiKey ? '시뮬레이션 모드' : '데모 모드 (키 입력)';
  }
}

// Parse NEIS DDISH_NM String to Structured Dish Array
function parseDishes(ddishNmStr) {
  if (!ddishNmStr) return [];
  // Split items by <br/> or line break
  const rawItems = ddishNmStr.split(/<br\s*\/?>|\n/gi);

  return rawItems.map(item => {
    let cleanText = item.trim();
    if (!cleanText) return null;

    // Extract allergy numbers (e.g. 1.2.5.10 or (1,2,5))
    // NEIS usually puts numbers like "쇠고기미역국5.6.16."
    const allergyMatch = cleanText.match(/([0-9\.]+)\.?$/);
    let allergyCodes = [];
    let name = cleanText;

    if (allergyMatch) {
      const numStr = allergyMatch[1];
      allergyCodes = numStr.split('.').map(n => parseInt(n, 10)).filter(n => !isNaN(n));
      name = cleanText.replace(/([0-9\.]+)\.?$/, '').trim();
    }

    // Clean up any trailing dots or brackets
    name = name.replace(/[\.\(\)]+$/, '').trim();

    return {
      name,
      allergyCodes
    };
  }).filter(Boolean);
}

// Render Meal Card UI
function renderMealCard(data) {
  const mealRows = data?.mealServiceDietInfo?.[1]?.row || [];

  if (mealRows.length === 0) {
    el.mealCardContainer.innerHTML = `
      <div class="state-container">
        <div class="state-icon">🏫</div>
        <div class="state-title">해당 날짜에는 등록된 급식 정보가 없습니다.</div>
        <div class="state-desc">주말, 공휴일 또는 방학 기간일 수 있습니다.</div>
      </div>
    `;
    return;
  }

  const mealInfo = mealRows[0]; // Primary meal (중식)
  const dishes = parseDishes(mealInfo.DDISH_NM);

  // Check Allergen Matches
  let matchedAllergyCount = 0;
  dishes.forEach(dish => {
    const hasMatch = dish.allergyCodes.some(code => state.selectedAllergies.includes(code));
    if (hasMatch) matchedAllergyCount++;
  });

  const isSafe = matchedAllergyCount === 0;

  const cardHtml = `
    <div class="meal-card">
      <div class="meal-card-header">
        <div class="meal-card-title">
          <h2>오늘의 ${mealInfo.MMEAL_SC_NM || '중식'} 🍱</h2>
          <span class="school-tag">${mealInfo.SCHUL_NM || '청주중학교'}</span>
        </div>
        <div class="calorie-badge">
          🔥 ${mealInfo.CAL_INFO || '정보 없음'}
        </div>
      </div>

      <div class="safety-status-bar ${isSafe ? 'safe' : 'warning'}">
        <span>${isSafe ? '✅' : '⚠️'}</span>
        <span>
          ${isSafe 
            ? '선택하신 알레르기 유발 성분이 포함되지 않은 안전한 식단입니다!' 
            : `주의! 등록한 알레르기 항목이 포함된 식단이 ${matchedAllergyCount}개 감지되었습니다.`
          }
        </span>
      </div>

      <div class="dishes-list">
        ${dishes.map(dish => {
          const matchedCodes = dish.allergyCodes.filter(c => state.selectedAllergies.includes(c));
          const hasMatch = matchedCodes.length > 0;
          const isHidden = hasMatch && state.filterMode === 'hide';

          return `
            <div class="dish-item ${hasMatch ? 'contains-allergen' : ''} ${isHidden ? 'hidden-dish' : ''}">
              <div class="dish-name-row">
                <span class="dish-name">${dish.name}</span>
                ${hasMatch ? `<span class="allergy-alert-tag">⚠️ 알레르기 주의</span>` : ''}
              </div>
              <div class="dish-allergies-row">
                ${dish.allergyCodes.map(code => {
                  const allergyItem = ALLERGY_LIST.find(a => a.id === code);
                  const isUserSelected = state.selectedAllergies.includes(code);
                  if (!allergyItem) return '';
                  return `
                    <span class="allergen-badge ${isUserSelected ? 'match' : ''}">
                      ${allergyItem.emoji} ${allergyItem.name}
                    </span>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="meal-card-footer">
        <button class="btn-secondary" id="openNutritionBtn">
          📊 원산지 및 영양정보 보기
        </button>
        <button class="btn-primary" id="shareMealBtn">
          📋 식단 공유하기 (복사)
        </button>
      </div>
    </div>
  `;

  el.mealCardContainer.innerHTML = cardHtml;

  // Add Dynamic Button Handlers inside Card
  document.getElementById('openNutritionBtn')?.addEventListener('click', () => {
    document.getElementById('originInfoText').textContent = mealInfo.ORGP_INFO || '원산지 정보가 표시되지 않았습니다.';
    document.getElementById('nutrInfoText').textContent = mealInfo.NUTR_INFO || '영양 성분 정보가 표시되지 않았습니다.';
    el.nutritionModal.classList.add('active');
  });

  document.getElementById('shareMealBtn')?.addEventListener('click', () => {
    const textToCopy = `[청주중학교 급식 알리미] ${formatDateToReadable(state.currentDate)}\n- ${mealInfo.MMEAL_SC_NM}: ${dishes.map(d => d.name).join(', ')}\n- 칼로리: ${mealInfo.CAL_INFO}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      showToast('📋 식단 정보가 클립보드에 복사되었습니다!');
    });
  });
}
