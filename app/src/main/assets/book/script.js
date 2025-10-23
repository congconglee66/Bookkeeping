// 数据存储键名
const STORAGE_KEY = 'bookkeeping_records';
const CUSTOM_CATEGORIES_KEY = 'custom_categories';
const FIXED_EXPENSES_KEY = 'fixed_expenses';

// 分类数据（使用value作为翻译键）
const categories = {
    expense: [
        { value: 'food', icon: '🍜' },
        { value: 'transport', icon: '🚗' },
        { value: 'shopping', icon: '🛍️' },
        { value: 'entertainment', icon: '🎮' },
        { value: 'healthcare', icon: '💊' },
        { value: 'education', icon: '📚' },
        { value: 'housing', icon: '🏠' },
        { value: 'utilities', icon: '💡' },
        { value: 'communication', icon: '📱' },
        { value: 'clothing', icon: '👔' },
        { value: 'beauty', icon: '💄' },
        { value: 'other', icon: '📝' }
    ],
    income: [
        { value: 'salary', icon: '💼' },
        { value: 'bonus', icon: '🎁' },
        { value: 'investment', icon: '📈' },
        { value: 'freelance', icon: '💻' },
        { value: 'gift', icon: '🧧' },
        { value: 'other', icon: '💰' }
    ]
};

// 获取分类标签（支持多语言）
function getCategoryLabel(type, value) {
    return t(`category${type.charAt(0).toUpperCase() + type.slice(1)}.${value}`);
}

// 当前状态
let currentType = 'expense'; // 默认选择支出
let currentCategory = '';
let currentDate = new Date().toISOString().split('T')[0];
let currentMonth = new Date().toISOString().slice(0, 7);
let currentDetailMonth = new Date().toISOString().slice(0, 7);

// 初始化应用
function init() {
    applyTranslations();
    initTabbar();
    initDetailPage();
    initAddPage();
    initChartPage();
    initBudgetPage();
    initMePage();
    
    // 初始化隐私声明弹窗
    initPrivacyNotice();
    
    // 初始化用户引导（首次使用）
    initGuide();
}

// 应用翻译到页面元素
function applyTranslations() {
    // 明细页面
    const detailTitle = document.querySelector('#detailPage .page-header h1');
    if (detailTitle) detailTitle.textContent = t('detail.title');
    
    // 明细页面统计标签
    const statLabels = document.querySelectorAll('.stat-label-inline');
    if (statLabels[0]) statLabels[0].textContent = t('detail.income');
    if (statLabels[1]) statLabels[1].textContent = t('detail.expense');
    if (statLabels[2]) statLabels[2].textContent = t('detail.balance');
    
    // 记账页面
    const addTitle = document.querySelector('#addPage .page-header h1');
    if (addTitle) addTitle.textContent = t('add.title');
    
    // 预算页面
    const budgetTitle = document.querySelector('#budgetPage .page-header h1');
    if (budgetTitle) budgetTitle.textContent = t('budget.title');
    
    const billLabels = document.querySelectorAll('.bill-label');
    if (billLabels[0]) billLabels[0].textContent = t('budget.setBudgetAmount');
    if (billLabels[1]) billLabels[1].textContent = t('budget.expense');
    if (billLabels[2]) billLabels[2].textContent = t('budget.balance');
    
    const infoLabels = document.querySelectorAll('.info-label');
    if (infoLabels[0]) infoLabels[0].textContent = t('budget.remaining');
    if (infoLabels[1]) infoLabels[1].textContent = t('budget.totalBudget');
    if (infoLabels[2]) infoLabels[2].textContent = t('budget.spent');
    
    const budgetEditTitle = document.querySelector('#budgetEditOverlay h3');
    if (budgetEditTitle) budgetEditTitle.textContent = t('budget.setBudget');
    
    const budgetAmountLabel = document.getElementById('budgetAmountLabel');
    if (budgetAmountLabel) budgetAmountLabel.textContent = t('budget.budgetAmountLabel');
    
    const budgetInput = document.getElementById('budgetAmountInput');
    if (budgetInput) budgetInput.placeholder = t('budget.enterAmount');
    
    const confirmBudget = document.getElementById('confirmBudget');
    if (confirmBudget) confirmBudget.textContent = t('common.confirm');
    
    // 固定支出
    const fixedExpenseTitle = document.getElementById('fixedExpenseTitle');
    if (fixedExpenseTitle) fixedExpenseTitle.textContent = t('budget.fixedExpense');
    
    const addFixedBtn = document.getElementById('addFixedExpense');
    if (addFixedBtn) {
        // 使用innerHTML保留"+"号不翻译
        const plusSign = addFixedBtn.textContent.includes('+') ? '+ ' : '';
        addFixedBtn.textContent = plusSign + t('budget.addFixedExpense');
    }
    
    const fixedExpenseNameLabel = document.getElementById('fixedExpenseNameLabel');
    if (fixedExpenseNameLabel) fixedExpenseNameLabel.textContent = t('budget.expenseName');
    
    const fixedExpenseAmountLabel = document.getElementById('fixedExpenseAmountLabel');
    if (fixedExpenseAmountLabel) fixedExpenseAmountLabel.textContent = t('budget.monthlyAmount');
    
    const fixedExpenseName = document.getElementById('fixedExpenseName');
    if (fixedExpenseName) fixedExpenseName.placeholder = t('budget.expenseNamePlaceholder');
    
    const fixedExpenseAmount = document.getElementById('fixedExpenseAmount');
    if (fixedExpenseAmount) fixedExpenseAmount.placeholder = t('budget.enterAmount');
    
    const confirmFixedExpense = document.getElementById('confirmFixedExpense');
    if (confirmFixedExpense) confirmFixedExpense.textContent = t('common.confirm');
    
    // 我的页面
    const meTitle = document.querySelector('#mePage .page-header h1');
    if (meTitle) meTitle.textContent = t('me.title');
    
    const settingLabels = document.querySelectorAll('.setting-label');
    if (settingLabels[0]) settingLabels[0].textContent = t('me.switchLang');
    if (settingLabels[1]) settingLabels[1].textContent = t('me.notification');
    if (settingLabels[2]) settingLabels[2].textContent = t('me.vibration');
    if (settingLabels[3]) settingLabels[3].textContent = t('me.inviteFriend');
    if (settingLabels[4]) settingLabels[4].textContent = t('me.rateApp');
    if (settingLabels[5]) settingLabels[5].textContent = t('me.exportData');
    
    const langModalTitle = document.querySelector('#languageOverlay h3');
    if (langModalTitle) langModalTitle.textContent = t('me.selectLang');
    
    // Tabbar文字
    const tabLabels = document.querySelectorAll('.tab-label');
    if (tabLabels[0]) tabLabels[0].textContent = t('tabbar.detail');
    if (tabLabels[1]) tabLabels[1].textContent = t('tabbar.chart');
    if (tabLabels[2]) tabLabels[2].textContent = t('tabbar.budget');
    if (tabLabels[3]) tabLabels[3].textContent = t('tabbar.me');
    
    // 类型切换按钮（记账页面）
    const typeBtns = document.querySelectorAll('.type-btn');
    if (typeBtns[0]) typeBtns[0].childNodes[0].textContent = t('add.typeExpense') + ' ';
    if (typeBtns[1]) typeBtns[1].childNodes[0].textContent = t('add.typeIncome') + ' ';
    
    // 时间标签
    const timeTabs = document.querySelectorAll('.time-tab');
    if (timeTabs[0]) timeTabs[0].textContent = t('chart.week');
    if (timeTabs[1]) timeTabs[1].textContent = t('chart.month');
    if (timeTabs[2]) timeTabs[2].textContent = t('chart.year');
    
    // 类型下拉选项
    const typeOptions = document.querySelectorAll('.type-option');
    typeOptions.forEach(option => {
        const type = option.getAttribute('data-type');
        const textSpan = option.querySelector('.type-text');
        if (textSpan && type) {
            textSpan.textContent = type === 'expense' ? t('chart.expense') : t('chart.income');
        }
    });
    
    // 图表类型显示
    const chartTypeText = document.getElementById('chartTypeText');
    if (chartTypeText) {
        chartTypeText.textContent = chartType === 'expense' ? t('chart.expense') : t('chart.income');
    }
    
    // 图表统计标签
    const chartStatLabels = document.querySelectorAll('.chart-stat-item .stat-label');
    if (chartStatLabels[0]) chartStatLabels[0].textContent = t('chart.total');
    if (chartStatLabels[1]) chartStatLabels[1].textContent = t('chart.average');
    
    // 排行榜标题
    const rankingTitle = document.getElementById('rankingTitle');
    if (rankingTitle) {
        rankingTitle.textContent = chartType === 'expense' ? t('chart.expenseRanking') : t('chart.incomeRanking');
    }
    
    // 空状态提示
    const detailEmpty = document.querySelector('#detailEmpty p');
    if (detailEmpty) detailEmpty.textContent = '📝 ' + t('detail.noRecord');
    
    // 月份选择器
    const pickerCancel = document.getElementById('pickerCancel');
    const pickerConfirm = document.getElementById('pickerConfirm');
    const pickerTitle = document.querySelector('#monthPickerOverlay .picker-title');
    if (pickerCancel) pickerCancel.textContent = t('monthPicker.cancel');
    if (pickerConfirm) pickerConfirm.textContent = t('monthPicker.confirm');
    if (pickerTitle) pickerTitle.textContent = t('monthPicker.title');
    
    // 日期选择器
    const dateCancel = document.getElementById('dateCancel');
    const dateConfirm = document.getElementById('dateConfirm');
    const datePickerTitle = document.querySelector('#datePickerOverlay .picker-title');
    if (dateCancel) dateCancel.textContent = t('datePicker.cancel');
    if (dateConfirm) dateConfirm.textContent = t('datePicker.confirm');
    if (datePickerTitle) datePickerTitle.textContent = t('datePicker.title');
    
    // 时间选择器
    const timePickerCancel = document.getElementById('timePickerCancel');
    const timePickerConfirm = document.getElementById('timePickerConfirm');
    const timePickerTitle = document.querySelector('#timePickerOverlay .picker-title');
    if (timePickerCancel) timePickerCancel.textContent = t('timePicker.cancel');
    if (timePickerConfirm) timePickerConfirm.textContent = t('timePicker.confirm');
    if (timePickerTitle) timePickerTitle.textContent = t('timePicker.title');
    
    // 计算器按钮
    const calcDate = document.getElementById('calcDate');
    const calcDelete = document.getElementById('calcDelete');
    const calcEqual = document.getElementById('calcEqual');
    if (calcDate) calcDate.textContent = t('add.date');
    if (calcDelete) calcDelete.textContent = t('add.delete');
    if (calcEqual) calcEqual.textContent = t('add.complete');
    
    // 计算器备注输入框
    const calcNote = document.getElementById('calcNote');
    if (calcNote) calcNote.placeholder = t('add.note');
    
    // 添加分类弹窗
    const addCategoryTitle = document.querySelector('#addCategoryOverlay h3');
    const categoryNameLabel = document.querySelector('#addCategoryOverlay .input-group:first-child label');
    const categoryIconLabel = document.querySelector('#addCategoryOverlay .input-group:last-child label');
    const categoryNameInput = document.getElementById('categoryNameInput');
    const confirmAddCategory = document.getElementById('confirmAddCategory');
    
    if (addCategoryTitle) addCategoryTitle.textContent = t('addCategoryModal.title');
    if (categoryNameLabel) categoryNameLabel.textContent = t('addCategoryModal.nameLabel');
    if (categoryIconLabel) categoryIconLabel.textContent = t('addCategoryModal.iconLabel');
    if (categoryNameInput) categoryNameInput.placeholder = t('addCategoryModal.namePlaceholder');
    if (confirmAddCategory) confirmAddCategory.textContent = t('addCategoryModal.confirm');
    
    // 隐私声明弹窗
    const privacyTitle = document.getElementById('privacyTitle');
    const privacyText = document.getElementById('privacyText');
    const privacyConfirm = document.getElementById('privacyConfirm');
    if (privacyTitle) privacyTitle.textContent = t('privacy.title');
    if (privacyText) privacyText.textContent = t('privacy.message');
    if (privacyConfirm) privacyConfirm.textContent = t('privacy.confirm');
}

// ========== Tabbar ========== 
function initTabbar() {
    const tabItems = document.querySelectorAll('.tab-item');
    
    tabItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetPage = item.getAttribute('data-page');
            if (!targetPage) return;
            
            // 切换tab激活状态和图标
            tabItems.forEach(tab => {
                tab.classList.remove('active');
                // 更新图标为未选中状态
                const iconName = tab.getAttribute('data-icon');
                const img = tab.querySelector('img');
                if (img && iconName && !tab.classList.contains('add-tab')) {
                    img.src = `img/${iconName}.png`;
                }
            });
            
            item.classList.add('active');
            
            // 更新当前选中的图标
            const iconName = item.getAttribute('data-icon');
            const img = item.querySelector('img');
            if (img && iconName && !item.classList.contains('add-tab')) {
                img.src = `img/${iconName}-select.png`;
            }
            
            // 切换页面
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            document.getElementById(targetPage).classList.add('active');
            
            // 页面切换时刷新数据
            if (targetPage === 'detailPage') {
                updateMonthDisplay();
                loadDetailData();
            } else if (targetPage === 'chartPage') {
                loadChartData();
            } else if (targetPage === 'budgetPage') {
                loadBudgetData();
            } else if (targetPage === 'mePage') {
                updateCurrentLanguageDisplay();
            }
        });
    });
}

// ========== 明细页面 ========== 
function initDetailPage() {
    const monthDisplay = document.getElementById('monthDisplay');
    
    // 初始化月份选择器
    initMonthPicker();
    
    // 设置默认月份
    updateMonthDisplay();
    
    // 点击显示区域打开月份选择器
    monthDisplay.addEventListener('click', () => {
        openMonthPicker();
    });
    
    // 加载数据
    loadDetailData();
}

// 初始化iOS风格月份选择器
function initMonthPicker() {
    const overlay = document.getElementById('monthPickerOverlay');
    const yearColumn = document.getElementById('yearColumn');
    const monthColumn = document.getElementById('monthColumn');
    const cancelBtn = document.getElementById('pickerCancel');
    const confirmBtn = document.getElementById('pickerConfirm');
    
    let tempYear, tempMonth;
    
    // 生成年份选项（2020-2030）- 只显示数字
    const yearOptions = yearColumn.querySelector('.picker-options');
    for (let year = 2020; year <= 2030; year++) {
        const option = document.createElement('div');
        option.className = 'picker-option';
        option.textContent = `${year}`;
        option.dataset.value = year;
        yearOptions.appendChild(option);
    }
    
    // 生成月份选项 - 只显示数字
    const monthOptions = monthColumn.querySelector('.picker-options');
    for (let month = 1; month <= 12; month++) {
        const option = document.createElement('div');
        option.className = 'picker-option';
        option.textContent = `${month}`;
        option.dataset.value = month;
        monthOptions.appendChild(option);
    }
    
    // 滚动事件处理
    function handleScroll(column, isYear) {
        const options = column.querySelectorAll('.picker-option');
        const columnRect = column.getBoundingClientRect();
        const centerY = columnRect.top + columnRect.height / 2;
        
        let closestOption = null;
        let minDistance = Infinity;
        
        options.forEach(option => {
            const optionRect = option.getBoundingClientRect();
            const optionCenterY = optionRect.top + optionRect.height / 2;
            const distance = Math.abs(centerY - optionCenterY);
            
            option.classList.remove('active');
            
            if (distance < minDistance) {
                minDistance = distance;
                closestOption = option;
            }
        });
        
        if (closestOption) {
            closestOption.classList.add('active');
            if (isYear) {
                tempYear = parseInt(closestOption.dataset.value);
            } else {
                tempMonth = parseInt(closestOption.dataset.value);
            }
        }
    }
    
    yearColumn.addEventListener('scroll', () => handleScroll(yearColumn, true));
    monthColumn.addEventListener('scroll', () => handleScroll(monthColumn, false));
    
    // 取消按钮
    cancelBtn.addEventListener('click', () => {
        closeMonthPicker();
    });
    
    // 确定按钮
    confirmBtn.addEventListener('click', () => {
        if (tempYear && tempMonth) {
            currentDetailMonth = `${tempYear}-${String(tempMonth).padStart(2, '0')}`;
            updateMonthDisplay();
            loadDetailData();
        }
        closeMonthPicker();
    });
    
    // 点击遮罩关闭
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeMonthPicker();
        }
    });
}

// 打开月份选择器
function openMonthPicker() {
    const overlay = document.getElementById('monthPickerOverlay');
    const [year, month] = currentDetailMonth.split('-');
    
    overlay.classList.add('show');
    setTimeout(() => {
        overlay.classList.add('active');
    }, 10);
    
    // 滚动到当前选中的年月
    setTimeout(() => {
        scrollToValue('yearColumn', parseInt(year));
        scrollToValue('monthColumn', parseInt(month));
    }, 100);
}

// 关闭月份选择器
function closeMonthPicker() {
    const overlay = document.getElementById('monthPickerOverlay');
    overlay.classList.remove('active');
    setTimeout(() => {
        overlay.classList.remove('show');
    }, 300);
}

// 滚动到指定值
function scrollToValue(columnId, value) {
    const column = document.getElementById(columnId);
    const options = column.querySelectorAll('.picker-option');
    
    options.forEach(option => {
        if (parseInt(option.dataset.value) === value) {
            const optionTop = option.offsetTop;
            const columnHeight = column.clientHeight;
            const optionHeight = option.clientHeight;
            column.scrollTop = optionTop - (columnHeight / 2) + (optionHeight / 2);
            option.classList.add('active');
        }
    });
}

// 更新月份显示文本
function updateMonthDisplay() {
    const yearText = document.getElementById('yearText');
    const monthText = document.getElementById('monthText');
    
    if (yearText && monthText) {
        const [year, month] = currentDetailMonth.split('-');
        yearText.textContent = `${year}`;
        monthText.innerHTML = `${parseInt(month)} <span class="arrow-down">▼</span>`;
    }
}

function loadDetailData() {
    const records = getRecords().filter(r => r.date.startsWith(currentDetailMonth));
    
    // 计算月度统计
    let monthIncome = 0;
    let monthExpense = 0;
    
    records.forEach(record => {
        if (record.type === 'income') {
            monthIncome += record.amount;
        } else {
            monthExpense += record.amount;
        }
    });
    
    // 计算盈余
    const monthBalance = monthIncome - monthExpense;
    
    // 更新统计显示
    document.getElementById('monthIncome').textContent = formatMoney(monthIncome);
    document.getElementById('monthExpense').textContent = formatMoney(monthExpense);
    document.getElementById('monthBalance').textContent = formatMoney(monthBalance);
    
    // 渲染明细列表
    renderDetailList(records);
}

function renderDetailList(records) {
    const detailList = document.getElementById('detailList');
    const detailEmpty = document.getElementById('detailEmpty');
    
    if (records.length === 0) {
        detailList.style.display = 'none';
        detailEmpty.style.display = 'block';
        return;
    }
    
    detailList.style.display = 'flex';
    detailEmpty.style.display = 'none';
    
    // 按时间戳排序
    records.sort((a, b) => b.timestamp - a.timestamp);
    
    detailList.innerHTML = records.map(record => {
        const categoryInfo = getCategoryInfo(record.type, record.category);
        const amountClass = record.type === 'income' ? 'income' : 'expense';
        const amountSign = record.type === 'income' ? '+' : '-';
        
        return `
            <div class="detail-item-wrapper" data-id="${record.id}">
                <div class="detail-delete-bg">${t('common.delete')}</div>
                <div class="detail-item">
                    <div class="detail-icon ${record.type}">
                        ${categoryInfo.icon}
                    </div>
                    <div class="detail-info">
                        <div class="detail-category">${categoryInfo.label}</div>
                        <div class="detail-note">${record.description || t('detail.noNote')}</div>
                    </div>
                    <div class="detail-amount ${amountClass}">
                        ${formatMoneyWithSign(record.amount, amountSign)}
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    // 为每个item添加滑动事件
    initSwipeDelete();
}

// 初始化滑动删除功能
function initSwipeDelete() {
    const wrappers = document.querySelectorAll('.detail-item-wrapper');
    
    wrappers.forEach(wrapper => {
        const item = wrapper.querySelector('.detail-item');
        const deleteBtn = wrapper.querySelector('.detail-delete-bg');
        
        let startX = 0;
        let currentX = 0;
        let isDragging = false;
        let startTime = 0;
        
        // 触摸开始
        const handleStart = (clientX) => {
            startX = clientX;
            startTime = Date.now();
            isDragging = true;
            item.classList.add('swiping');
        };
        
        // 触摸移动
        const handleMove = (clientX) => {
            if (!isDragging) return;
            
            currentX = clientX;
            const deltaX = currentX - startX;
            
            // 只允许向左滑动
            if (deltaX < 0 && deltaX > -80) {
                item.style.transform = `translateX(${deltaX}px)`;
            } else if (deltaX < -80) {
                item.style.transform = `translateX(-80px)`;
            }
        };
        
        // 触摸结束
        const handleEnd = () => {
            if (!isDragging) return;
            
            isDragging = false;
            item.classList.remove('swiping');
            
            const deltaX = currentX - startX;
            const deltaTime = Date.now() - startTime;
            
            // 如果滑动距离超过40px或者快速滑动，则显示删除按钮
            if (deltaX < -40 || (deltaX < -20 && deltaTime < 200)) {
                item.style.transform = 'translateX(-80px)';
            } else {
                item.style.transform = 'translateX(0)';
            }
        };
        
        // 触摸事件
        item.addEventListener('touchstart', (e) => {
            handleStart(e.touches[0].clientX);
        });
        
        item.addEventListener('touchmove', (e) => {
            handleMove(e.touches[0].clientX);
        });
        
        item.addEventListener('touchend', handleEnd);
        
        // 鼠标事件（用于桌面测试）
        item.addEventListener('mousedown', (e) => {
            handleStart(e.clientX);
            
            const onMouseMove = (e) => {
                handleMove(e.clientX);
            };
            
            const onMouseUp = () => {
                handleEnd();
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
            };
            
            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
        });
        
        // 点击删除按钮
        deleteBtn.addEventListener('click', () => {
            const id = wrapper.getAttribute('data-id');
            deleteRecord(id);
        });
        
        // 点击其他地方关闭删除按钮
        const closeDelete = (e) => {
            if (!wrapper.contains(e.target)) {
                item.style.transform = 'translateX(0)';
            }
        };
        
        document.addEventListener('touchstart', closeDelete);
        document.addEventListener('mousedown', closeDelete);
    });
}

// ========== 记账页面 ========== 
let calcExpression = '';
let calcResult = 0;
let selectedDate = new Date().toISOString().split('T')[0];
let isReadyToSave = false; // 计算器按钮状态：是否准备保存

function initAddPage() {
    const typeBtns = document.querySelectorAll('.type-btn');
    
    // 类型切换
    typeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            typeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentType = btn.getAttribute('data-type');
            currentCategory = '';
            renderCategoryGrid();
        });
    });
    
    // 初始化日期显示为当天
    const now = new Date();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const calcDateBtn = document.getElementById('calcDate');
    if (calcDateBtn) {
        calcDateBtn.textContent = `${month}/${day}`;
    }
    
    // 初始化计算器
    initCalculator();
    
    // 初始化日期选择器
    initDatePicker();
    
    // 初始化添加分类弹窗
    initAddCategoryModal();
    
    // 初始化分类网格
    renderCategoryGrid();
}

// 初始化计算器
function initCalculator() {
    const overlay = document.getElementById('calculatorOverlay');
    const display = document.getElementById('calcDisplay');
    const noteInput = document.getElementById('calcNote');
    const calcBtns = document.querySelectorAll('.calc-btn');
    const deleteBtn = document.getElementById('calcDelete');
    const equalBtn = document.getElementById('calcEqual');
    const dateBtn = document.getElementById('calcDate');
    
    let hasCalculated = false; // 是否已经计算过
    
    // 数字和运算符按钮
    calcBtns.forEach(btn => {
        if (btn.dataset.value) {
            btn.addEventListener('click', () => {
                const value = btn.dataset.value;
                
                // 如果点击的是运算符
                if (value === '+' || value === '-') {
                    calcExpression += value;
                    updateCalcDisplay();
                    // 将完成改为等于号
                    equalBtn.textContent = '=';
                    isReadyToSave = false;
                    hasCalculated = false;
                } else {
                    if (value === '.' && calcExpression.includes('.')) {
                        // 防止多个小数点
                        return;
                    }
                    
                    calcExpression += value;
                    updateCalcDisplay();
                    
                    // 如果没有运算符，按钮应该是"完成"
                    if (!calcExpression.includes('+') && !calcExpression.includes('-')) {
                        equalBtn.textContent = t('add.complete');
                        isReadyToSave = true;
                        hasCalculated = false;
                    }
                }
            });
        }
    });
    
    // 删除按钮
    deleteBtn.addEventListener('click', () => {
        calcExpression = calcExpression.slice(0, -1);
        updateCalcDisplay();
        
        // 检查删除后是否还有运算符
        if (!calcExpression.includes('+') && !calcExpression.includes('-')) {
            equalBtn.textContent = t('add.complete');
            isReadyToSave = true;
            hasCalculated = false;
        } else {
            // 如果还有运算符，按钮应该是"="
            equalBtn.textContent = '=';
            isReadyToSave = false;
            hasCalculated = false;
        }
    });
    
    // 等于/完成按钮
    equalBtn.addEventListener('click', () => {
        console.log('点击等于/完成按钮', {
            buttonText: equalBtn.textContent,
            isReadyToSave: isReadyToSave,
            calcExpression: calcExpression,
            hasCalculated: hasCalculated
        });
        
        // 使用状态变量判断，而不是文本比较
        if (!isReadyToSave && calcExpression && (calcExpression.includes('+') || calcExpression.includes('-'))) {
            // 需要计算（有运算符）
            try {
                calcResult = eval(calcExpression);
                calcExpression = calcResult.toString();
                updateCalcDisplay();
                equalBtn.textContent = t('add.complete');
                isReadyToSave = true;
                hasCalculated = true;
            } catch (e) {
                showToast(t('common.error'));
            }
        } else if (isReadyToSave && calcExpression) {
            // 准备保存
            saveCalculatorRecord(noteInput.value.trim());
        } else {
            // 没有输入金额
            showToast(t('add.inputAmount'));
        }
    });
    
    // 日期按钮
    dateBtn.addEventListener('click', () => {
        openDatePicker();
    });
    
    // 点击遮罩关闭
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeCalculator();
        }
    });
}

// 更新计算器显示
function updateCalcDisplay() {
    const display = document.getElementById('calcDisplay');
    display.textContent = calcExpression || '0';
}

// 打开计算器
function openCalculator() {
    const overlay = document.getElementById('calculatorOverlay');
    calcExpression = '';
    calcResult = 0;
    isReadyToSave = true; // 初始状态为可保存
    updateCalcDisplay();
    document.getElementById('calcNote').value = '';
    document.getElementById('calcEqual').textContent = t('add.complete');
    
    overlay.classList.add('show');
    setTimeout(() => {
        overlay.classList.add('active');
    }, 10);
}

// 关闭计算器
function closeCalculator() {
    const overlay = document.getElementById('calculatorOverlay');
    overlay.classList.remove('active');
    setTimeout(() => {
        overlay.classList.remove('show');
    }, 300);
    
    // 重置状态
    calcExpression = '';
    calcResult = 0;
    isReadyToSave = false;
}

// 保存计算器记录
function saveCalculatorRecord(note) {
    const amount = parseFloat(calcExpression);
    
    if (!amount || amount <= 0) {
        showToast('请输入金额');
        return;
    }
    
    if (!currentCategory) {
        showToast(t('add.selectCategoryFirst'));
        closeCalculator();
        return;
    }
    
    const record = {
        id: Date.now().toString(),
        type: currentType,
        category: currentCategory,
        amount: amount,
        date: selectedDate,
        description: note,
        timestamp: Date.now()
    };
    
    saveRecord(record);
    closeCalculator();
    showToast(t('add.addSuccess'));
    
    // 如果在引导模式且在步骤3（点击完成按钮），自动进入下一步
    const guideOverlay = document.getElementById('guideOverlay');
    if (guideOverlay && guideOverlay.classList.contains('show') && currentGuideStep === 2) {
        setTimeout(() => {
            nextGuideStep();
        }, 800); // 等待保存提示和计算器关闭动画
        return; // 不切换到明细页面，让引导系统控制
    }
    
    // 切换到明细页面
    setTimeout(() => {
        currentDetailMonth = selectedDate.slice(0, 7);
        updateMonthDisplay();
        document.querySelectorAll('.tab-item')[0].click();
    }, 500);
}

function renderCategoryGrid() {
    const categoryGrid = document.getElementById('categoryGrid');
    const categoryList = categories[currentType];
    const customCategories = getCustomCategories(currentType);
    
    // 合并默认分类和自定义分类
    const allCategories = [...customCategories, ...categoryList];
    
    // 第一个是添加分类按钮
    let html = `
        <div class="category-btn add-category-btn-grid" onclick="openAddCategoryModal()">
            <div class="icon">➕</div>
            <div class="label">${t('add.addCategory')}</div>
        </div>
    `;
    
    // 添加所有分类
    html += allCategories.map(cat => {
        const isActive = currentCategory === cat.value ? 'active' : '';
        const label = cat.label || getCategoryLabel(currentType, cat.value);
        return `
            <div class="category-btn ${isActive}" onclick="selectCategory('${cat.value}')">
                <div class="icon">${cat.icon}</div>
                <div class="label">${label}</div>
            </div>
        `;
    }).join('');
    
    categoryGrid.innerHTML = html;
}

window.selectCategory = function(category) {
    currentCategory = category;
    renderCategoryGrid();
    // 选择分类后打开计算器
    openCalculator();
    
    // 如果在引导模式且在步骤2，自动进入下一步
    const guideOverlay = document.getElementById('guideOverlay');
    if (guideOverlay && guideOverlay.classList.contains('show') && currentGuideStep === 1) {
        setTimeout(() => {
            nextGuideStep();
        }, 500);
    }
}

// 获取自定义分类
function getCustomCategories(type) {
    const data = localStorage.getItem(CUSTOM_CATEGORIES_KEY);
    const customCategories = data ? JSON.parse(data) : { expense: [], income: [] };
    return customCategories[type] || [];
}

// 保存自定义分类
function saveCustomCategory(type, category) {
    const data = localStorage.getItem(CUSTOM_CATEGORIES_KEY);
    const customCategories = data ? JSON.parse(data) : { expense: [], income: [] };
    
    if (!customCategories[type]) {
        customCategories[type] = [];
    }
    
    customCategories[type].push(category);
    localStorage.setItem(CUSTOM_CATEGORIES_KEY, JSON.stringify(customCategories));
}

// 初始化添加分类弹窗
function initAddCategoryModal() {
    const overlay = document.getElementById('addCategoryOverlay');
    const closeBtn = document.getElementById('closeCategoryModal');
    const confirmBtn = document.getElementById('confirmAddCategory');
    const nameInput = document.getElementById('categoryNameInput');
    const emojiGrid = document.getElementById('emojiGrid');
    
    // 常用emoji列表
    const emojis = [
        '🍜', '🍕', '🍔', '🍱', '🥗', '☕',
        '🚗', '🚌', '🚇', '✈️', '🚲', '🏃',
        '🛍️', '👔', '👗', '👟', '💄', '🎁',
        '🎮', '🎬', '🎵', '🎨', '⚽', '🏀',
        '💊', '🏥', '💉', '🩺', '😷', '🔬',
        '📚', '✏️', '📖', '🎓', '🖊️', '📝',
        '🏠', '🏡', '🏢', '🏨', '🏪', '🏫',
        '💡', '🔌', '💧', '🔥', '📱', '💻',
        '💰', '💵', '💴', '💶', '💷', '💳',
        '🎂', '🍰', '🍺', '🍷', '🌮', '🍿'
    ];
    
    let selectedEmoji = emojis[0];
    
    // 渲染emoji网格
    emojiGrid.innerHTML = emojis.map(emoji => {
        return `<div class="emoji-option" onclick="selectEmoji('${emoji}')">${emoji}</div>`;
    }).join('');
    
    // 关闭按钮
    closeBtn.addEventListener('click', () => {
        closeAddCategoryModal();
    });
    
    // 确定添加
    confirmBtn.addEventListener('click', () => {
        const name = nameInput.value.trim();
        const selectedEmojiElement = emojiGrid.querySelector('.emoji-option.selected');
        const emoji = selectedEmojiElement ? selectedEmojiElement.textContent : emojis[0];
        
        if (!name) {
            showToast(t('addCategoryModal.nameRequired'));
            return;
        }
        
        const newCategory = {
            value: 'custom_' + Date.now(),
            label: name,
            icon: emoji
        };
        
        saveCustomCategory(currentType, newCategory);
        closeAddCategoryModal();
        renderCategoryGrid();
        showToast(t('addCategoryModal.addSuccess'));
    });
    
    // 点击遮罩关闭
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeAddCategoryModal();
        }
    });
}

// 选择emoji
window.selectEmoji = function(emoji) {
    const options = document.querySelectorAll('.emoji-option');
    options.forEach(opt => {
        opt.classList.remove('selected');
        if (opt.textContent === emoji) {
            opt.classList.add('selected');
        }
    });
    
    // 更新选中的emoji
    const emojiGrid = document.getElementById('emojiGrid');
    emojiGrid.dataset.selected = emoji;
}

// 打开添加分类弹窗
window.openAddCategoryModal = function() {
    const overlay = document.getElementById('addCategoryOverlay');
    const nameInput = document.getElementById('categoryNameInput');
    const emojiGrid = document.getElementById('emojiGrid');
    
    // 重置输入
    nameInput.value = '';
    
    // 默认选中第一个emoji
    const firstEmoji = emojiGrid.querySelector('.emoji-option');
    if (firstEmoji) {
        document.querySelectorAll('.emoji-option').forEach(opt => opt.classList.remove('selected'));
        firstEmoji.classList.add('selected');
        emojiGrid.dataset.selected = firstEmoji.textContent;
    }
    
    overlay.classList.add('show');
    setTimeout(() => {
        overlay.classList.add('active');
    }, 10);
}

// 关闭添加分类弹窗
function closeAddCategoryModal() {
    const overlay = document.getElementById('addCategoryOverlay');
    overlay.classList.remove('active');
    setTimeout(() => {
        overlay.classList.remove('show');
    }, 300);
}

// 初始化日期选择器
function initDatePicker() {
    const overlay = document.getElementById('datePickerOverlay');
    const yearColumn = document.getElementById('dateYearColumn');
    const monthColumn = document.getElementById('dateMonthColumn');
    const dayColumn = document.getElementById('dateDayColumn');
    const cancelBtn = document.getElementById('dateCancel');
    const confirmBtn = document.getElementById('dateConfirm');
    
    let tempYear, tempMonth, tempDay;
    
    // 生成年份选项（2020-2030）- 只显示数字
    const yearOptions = yearColumn.querySelector('.picker-options');
    for (let year = 2020; year <= 2030; year++) {
        const option = document.createElement('div');
        option.className = 'picker-option';
        option.textContent = `${year}`;
        option.dataset.value = year;
        yearOptions.appendChild(option);
    }
    
    // 生成月份选项 - 只显示数字
    const monthOptions = monthColumn.querySelector('.picker-options');
    for (let month = 1; month <= 12; month++) {
        const option = document.createElement('div');
        option.className = 'picker-option';
        option.textContent = `${month}`;
        option.dataset.value = month;
        monthOptions.appendChild(option);
    }
    
    // 生成日期选项 - 只显示数字
    const dayOptions = dayColumn.querySelector('.picker-options');
    for (let day = 1; day <= 31; day++) {
        const option = document.createElement('div');
        option.className = 'picker-option';
        option.textContent = `${day}`;
        option.dataset.value = day;
        dayOptions.appendChild(option);
    }
    
    // 滚动事件处理
    function handleScroll(column, type) {
        const options = column.querySelectorAll('.picker-option');
        const columnRect = column.getBoundingClientRect();
        const centerY = columnRect.top + columnRect.height / 2;
        
        let closestOption = null;
        let minDistance = Infinity;
        
        options.forEach(option => {
            const optionRect = option.getBoundingClientRect();
            const optionCenterY = optionRect.top + optionRect.height / 2;
            const distance = Math.abs(centerY - optionCenterY);
            
            option.classList.remove('active');
            
            if (distance < minDistance) {
                minDistance = distance;
                closestOption = option;
            }
        });
        
        if (closestOption) {
            closestOption.classList.add('active');
            if (type === 'year') {
                tempYear = parseInt(closestOption.dataset.value);
            } else if (type === 'month') {
                tempMonth = parseInt(closestOption.dataset.value);
            } else if (type === 'day') {
                tempDay = parseInt(closestOption.dataset.value);
            }
        }
    }
    
    yearColumn.addEventListener('scroll', () => handleScroll(yearColumn, 'year'));
    monthColumn.addEventListener('scroll', () => handleScroll(monthColumn, 'month'));
    dayColumn.addEventListener('scroll', () => handleScroll(dayColumn, 'day'));
    
    // 取消按钮
    cancelBtn.addEventListener('click', () => {
        closeDatePicker();
    });
    
    // 确定按钮
    confirmBtn.addEventListener('click', () => {
        if (tempYear && tempMonth && tempDay) {
            selectedDate = `${tempYear}-${String(tempMonth).padStart(2, '0')}-${String(tempDay).padStart(2, '0')}`;
            document.getElementById('calcDate').textContent = `${tempMonth}/${tempDay}`;
        }
        closeDatePicker();
    });
    
    // 点击遮罩关闭
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeDatePicker();
        }
    });
}

// 打开日期选择器
function openDatePicker() {
    const overlay = document.getElementById('datePickerOverlay');
    const [year, month, day] = selectedDate.split('-');
    
    overlay.classList.add('show');
    setTimeout(() => {
        overlay.classList.add('active');
    }, 10);
    
    // 滚动到当前选中的日期
    setTimeout(() => {
        scrollToDateValue('dateYearColumn', parseInt(year));
        scrollToDateValue('dateMonthColumn', parseInt(month));
        scrollToDateValue('dateDayColumn', parseInt(day));
    }, 100);
}

// 关闭日期选择器
function closeDatePicker() {
    const overlay = document.getElementById('datePickerOverlay');
    overlay.classList.remove('active');
    setTimeout(() => {
        overlay.classList.remove('show');
    }, 300);
}

// 滚动到指定日期值
function scrollToDateValue(columnId, value) {
    const column = document.getElementById(columnId);
    const options = column.querySelectorAll('.picker-option');
    
    options.forEach(option => {
        if (parseInt(option.dataset.value) === value) {
            const optionTop = option.offsetTop;
            const columnHeight = column.clientHeight;
            const optionHeight = option.clientHeight;
            column.scrollTop = optionTop - (columnHeight / 2) + (optionHeight / 2);
            option.classList.add('active');
        }
    });
}

// ========== 图表页面 ========== 
let chartType = 'expense'; // 当前查看的类型：expense 或 income
let chartTimeRange = 'week'; // 当前时间区间：week, month, year

function initChartPage() {
    const typeDisplay = document.getElementById('chartTypeDisplay');
    const typeDropdown = document.getElementById('typeDropdown');
    const typeOptions = document.querySelectorAll('.type-option');
    const timeTabs = document.querySelectorAll('.time-tab');
    
    // 视图切换按钮
    const viewPieBtn = document.getElementById('viewPieBtn');
    const viewListBtn = document.getElementById('viewListBtn');
    const pieView = document.getElementById('rankingPieView');
    const listView = document.getElementById('rankingListView');
    
    viewPieBtn.addEventListener('click', () => {
        viewPieBtn.classList.add('active');
        viewListBtn.classList.remove('active');
        pieView.classList.add('active');
        listView.classList.remove('active');
    });
    
    viewListBtn.addEventListener('click', () => {
        viewListBtn.classList.add('active');
        viewPieBtn.classList.remove('active');
        listView.classList.add('active');
        pieView.classList.remove('active');
    });
    
    // 点击显示/隐藏下拉框
    typeDisplay.addEventListener('click', (e) => {
        e.stopPropagation();
        typeDropdown.classList.toggle('show');
    });
    
    // 选择类型选项
    typeOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            chartType = option.getAttribute('data-type');
            
            // 更新选中状态
            typeOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            
            // 更新显示文字
            document.getElementById('chartTypeText').textContent = chartType === 'expense' ? t('chart.expense') : t('chart.income');
            document.getElementById('rankingTitle').textContent = chartType === 'expense' ? t('chart.expenseRanking') : t('chart.incomeRanking');
            
            typeDropdown.classList.remove('show');
            loadChartData();
        });
    });
    
    // 阻止下拉框点击事件冒泡
    typeDropdown.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    
    // 点击其他地方关闭下拉框
    document.addEventListener('click', () => {
        typeDropdown.classList.remove('show');
    });
    
    // 时间区间切换
    timeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            timeTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            chartTimeRange = tab.getAttribute('data-range');
            loadChartData();
        });
    });
    
    // Canvas点击事件 - 显示当天详情
    const canvas = document.getElementById('chartCanvas');
    canvas.style.cursor = 'default';
    canvas.addEventListener('click', handleChartClick);
    
    // Canvas鼠标移动事件 - 显示悬停效果
    canvas.addEventListener('mousemove', handleChartHover);
    
    // Canvas鼠标离开事件 - 清除悬停效果
    canvas.addEventListener('mouseleave', () => {
        if (hoveredPointIndex !== -1) {
            hoveredPointIndex = -1;
            const records = getRecords().filter(r => r.type === chartType);
            const { filteredRecords, labels, data } = getChartDataByRange(records, chartTimeRange);
            drawLineChart(labels, data);
            canvas.style.cursor = 'default';
        }
    });
    
    // 初始化图表详情弹窗
    initChartDetailModal();
    
    // 加载数据
    loadChartData();
}

// 鼠标悬停时的高亮数据点
let hoveredPointIndex = -1;

function handleChartHover(e) {
    const canvas = document.getElementById('chartCanvas');
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // 检测是否悬停在数据点附近
    let foundPoint = null;
    let minDistance = Infinity;
    
    chartDataPoints.forEach((point, index) => {
        const distance = Math.sqrt(
            Math.pow(mouseX - point.x, 2) + 
            Math.pow(mouseY - point.y, 2)
        );
        
        if (distance <= 30 && distance < minDistance) {
            minDistance = distance;
            foundPoint = index;
        }
    });
    
    // 如果悬停点变化，重新绘制图表
    if (foundPoint !== hoveredPointIndex) {
        hoveredPointIndex = foundPoint;
        // 重新加载数据会触发重绘
        const records = getRecords().filter(r => r.type === chartType);
        const { filteredRecords, labels, data } = getChartDataByRange(records, chartTimeRange);
        drawLineChart(labels, data);
        
        // 改变光标样式
        if (foundPoint !== null) {
            canvas.style.cursor = 'pointer';
        } else {
            canvas.style.cursor = 'default';
        }
    }
}

function handleChartClick(e) {
    const canvas = document.getElementById('chartCanvas');
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    
    // 检测点击是否在某个数据点附近（30px范围内）
    let clickedPoint = null;
    let minDistance = Infinity;
    
    // 找到最近的数据点
    chartDataPoints.forEach(point => {
        const distance = Math.sqrt(
            Math.pow(clickX - point.x, 2) + 
            Math.pow(clickY - point.y, 2)
        );
        
        // 在30px容差范围内，选择最近的点
        if (distance <= 30 && distance < minDistance) {
            minDistance = distance;
            clickedPoint = point;
        }
    });
    
    if (clickedPoint) {
        console.log('点击了数据点:', clickedPoint.label, '金额:', clickedPoint.value);
        showChartDetail(clickedPoint);
        triggerVibration();
    } else {
        console.log('未点击到数据点，点击位置:', clickX, clickY);
        console.log('可用数据点:', chartDataPoints.length);
    }
}

function showChartDetail(point) {
    console.log('=== 显示图表详情 ===');
    console.log('点击的数据点:', point);
    console.log('时间范围:', chartTimeRange);
    console.log('图表类型:', chartType);
    
    const records = getRecords().filter(r => r.type === chartType);
    console.log('该类型的总记录数:', records.length);
    
    const { filteredRecords } = getChartDataByRange(records, chartTimeRange);
    console.log('过滤后的记录数:', filteredRecords.length);
    
    // 根据时间范围确定日期格式
    let dateToMatch;
    let dayRecords;
    
    if (chartTimeRange === 'week') {
        // 周视图：label格式是 "10/15"
        const now = new Date();
        const [labelMonth, labelDay] = point.label.split('/');
        const year = now.getFullYear();
        dateToMatch = `${year}-${String(labelMonth).padStart(2, '0')}-${String(labelDay).padStart(2, '0')}`;
        // 筛选当天的记录
        dayRecords = filteredRecords.filter(r => r.date === dateToMatch);
        console.log('周视图 - 匹配日期:', dateToMatch);
    } else if (chartTimeRange === 'month') {
        // 月视图：label格式是 "15"（日）
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(point.label).padStart(2, '0');
        dateToMatch = `${year}-${month}-${day}`;
        // 筛选当天的记录
        dayRecords = filteredRecords.filter(r => r.date === dateToMatch);
        console.log('月视图 - 匹配日期:', dateToMatch);
    } else if (chartTimeRange === 'year') {
        // 年视图：label格式是 "10月"
        const now = new Date();
        const year = now.getFullYear();
        const month = point.label.replace('月', '');
        dateToMatch = `${year}-${String(month).padStart(2, '0')}`;
        // 筛选整月的记录
        dayRecords = filteredRecords.filter(r => r.date.startsWith(dateToMatch));
        console.log('年视图 - 匹配月份:', dateToMatch);
    }
    
    console.log('找到的记录数:', dayRecords.length);
    console.log('记录详情:', dayRecords);
    console.log('==================');
    
    // 更新弹窗内容
    const titleElement = document.getElementById('chartDetailTitle');
    const totalElement = document.getElementById('chartDetailTotal');
    const listElement = document.getElementById('chartDetailList');
    
    // 设置标题
    if (chartTimeRange === 'year') {
        titleElement.textContent = `${point.label} ${t('detail.title')}`;
    } else {
        // 格式化日期显示
        const [year, month, day] = dateToMatch.split('-');
        titleElement.textContent = `${year}-${month}-${day} ${t('detail.title')}`;
    }
    
    // 计算总额
    const total = dayRecords.reduce((sum, record) => sum + record.amount, 0);
    totalElement.textContent = formatMoney(total);
    
    // 渲染记录列表
    if (dayRecords.length === 0) {
        listElement.innerHTML = `<div class="chart-detail-empty">${t('detail.noRecord')}</div>`;
    } else {
        listElement.innerHTML = dayRecords.map(record => {
            const categoryInfo = getCategoryInfo(record.type, record.category);
            return `
                <div class="chart-detail-item">
                    <div class="item-icon">${categoryInfo.icon}</div>
                    <div class="item-info">
                        <div class="item-category">${categoryInfo.label}</div>
                        <div class="item-note">${record.description || t('detail.noNote')}</div>
                    </div>
                    <div class="item-amount">${formatMoney(record.amount)}</div>
                </div>
            `;
        }).join('');
    }
    
    // 显示弹窗
    const overlay = document.getElementById('chartDetailOverlay');
    overlay.classList.add('show');
    setTimeout(() => {
        overlay.classList.add('active');
    }, 10);
}

function initChartDetailModal() {
    const overlay = document.getElementById('chartDetailOverlay');
    const closeBtn = document.getElementById('closeChartDetail');
    
    // 关闭按钮
    closeBtn.addEventListener('click', closeChartDetail);
    
    // 点击遮罩关闭
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeChartDetail();
        }
    });
}

function closeChartDetail() {
    const overlay = document.getElementById('chartDetailOverlay');
    overlay.classList.remove('active');
    setTimeout(() => {
        overlay.classList.remove('show');
    }, 300);
}

function loadChartData() {
    const records = getRecords().filter(r => r.type === chartType);
    const { filteredRecords, labels, data } = getChartDataByRange(records, chartTimeRange);
    
    // 计算总计和平均
    const total = data.reduce((sum, val) => sum + val, 0);
    const average = data.length > 0 ? total / data.length : 0;
    
    // 更新统计显示
    document.getElementById('chartTotal').textContent = formatMoney(total);
    document.getElementById('chartAverage').textContent = formatMoney(average);
    
    // 绘制折线图
    drawLineChart(labels, data);
    
    // 渲染排行榜
    renderRanking(filteredRecords);
}

// 根据时间区间获取数据
function getChartDataByRange(records, range) {
    const now = new Date();
    let labels = [];
    let data = [];
    let filteredRecords = [];
    
    if (range === 'week') {
        // 最近7天
        for (let i = 6; i >= 0; i--) {
            const date = new Date(now);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            labels.push(`${date.getMonth() + 1}/${date.getDate()}`);
            
            const dayRecords = records.filter(r => r.date === dateStr);
            const dayTotal = dayRecords.reduce((sum, r) => sum + r.amount, 0);
            data.push(dayTotal);
            filteredRecords.push(...dayRecords);
        }
    } else if (range === 'month') {
        // 本月每天
        const year = now.getFullYear();
        const month = now.getMonth();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            labels.push(`${day}`);
            
            const dayRecords = records.filter(r => r.date === dateStr);
            const dayTotal = dayRecords.reduce((sum, r) => sum + r.amount, 0);
            data.push(dayTotal);
            filteredRecords.push(...dayRecords);
        }
    } else if (range === 'year') {
        // 本年每月
        const year = now.getFullYear();
        
        for (let month = 1; month <= 12; month++) {
            const monthStr = `${year}-${String(month).padStart(2, '0')}`;
            labels.push(`${month}月`);
            
            const monthRecords = records.filter(r => r.date.startsWith(monthStr));
            const monthTotal = monthRecords.reduce((sum, r) => sum + r.amount, 0);
            data.push(monthTotal);
            filteredRecords.push(...monthRecords);
        }
    }
    
    return { filteredRecords, labels, data };
}

// 绘制折线图
// 存储图表数据点信息，用于点击检测
let chartDataPoints = [];

function drawLineChart(labels, data) {
    const canvas = document.getElementById('chartCanvas');
    const ctx = canvas.getContext('2d');
    
    // 设置canvas实际大小
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    ctx.scale(2, 2);
    
    const width = rect.width;
    const height = rect.height;
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    
    // 清空画布
    ctx.clearRect(0, 0, width, height);
    
    // 清空数据点数组
    chartDataPoints = [];
    
    if (data.length === 0 || data.every(v => v === 0)) {
        ctx.fillStyle = '#999999';
        ctx.font = '14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(t('chart.noData'), width / 2, height / 2);
        return;
    }
    
    const maxValue = Math.max(...data, 1);
    const stepX = chartWidth / (data.length - 1 || 1);
    
    // 绘制网格线
    ctx.strokeStyle = '#f0f0f0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
        const y = padding + (chartHeight / 4) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    
    // 绘制折线
    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    
    ctx.beginPath();
    data.forEach((value, index) => {
        const x = padding + stepX * index;
        const y = padding + chartHeight - (value / maxValue * chartHeight);
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    ctx.stroke();
    
    // 绘制数据点并保存坐标
    data.forEach((value, index) => {
        const x = padding + stepX * index;
        const y = padding + chartHeight - (value / maxValue * chartHeight);
        
        // 判断是否是悬停点
        const isHovered = hoveredPointIndex === index;
        
        if (isHovered) {
            // 悬停效果：更大的半透明外圈
            ctx.fillStyle = 'rgba(255, 215, 0, 0.3)';
            ctx.beginPath();
            ctx.arc(x, y, 12, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // 绘制外圈（白色边框）
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(x, y, isHovered ? 8 : 6, 0, Math.PI * 2);
        ctx.fill();
        
        // 绘制内圈（黄色实心）
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(x, y, isHovered ? 7 : 5, 0, Math.PI * 2);
        ctx.fill();
        
        // 如果是悬停点，显示数值提示
        if (isHovered) {
            ctx.fillStyle = '#000000';
            ctx.font = 'bold 12px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(formatMoney(value), x, y - 15);
        }
        
        // 保存数据点信息
        chartDataPoints.push({
            x: x,
            y: y,
            label: labels[index],
            value: value,
            index: index
        });
    });
    
    // 绘制X轴标签（显示部分标签以避免拥挤）
    ctx.fillStyle = '#999999';
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'center';
    
    const labelStep = Math.ceil(labels.length / 7);
    labels.forEach((label, index) => {
        if (index % labelStep === 0 || index === labels.length - 1) {
            const x = padding + stepX * index;
            ctx.fillText(label, x, height - padding + 20);
        }
    });
}

// 渲染排行榜
function renderRanking(records) {
    const rankingList = document.getElementById('rankingList');
    
    if (records.length === 0) {
        rankingList.innerHTML = `<div class="empty-state"><p>${t('chart.noData')}</p></div>`;
        // 清空饼状图
        drawRankingPieChart([]);
        return;
    }
    
    // 统计各分类金额
    const categoryMap = {};
    let total = 0;
    
    records.forEach(record => {
        if (!categoryMap[record.category]) {
            categoryMap[record.category] = 0;
        }
        categoryMap[record.category] += record.amount;
        total += record.amount;
    });
    
    // 转换为数组并排序
    const ranking = Object.entries(categoryMap)
        .map(([category, amount]) => ({
            category,
            amount,
            percent: total > 0 ? (amount / total * 100) : 0
        }))
        .sort((a, b) => b.amount - a.amount);
    
    // 定义颜色数组（与饼状图一致）
    const colors = [
        '#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
        '#FFEAA7', '#DFE6E9', '#74B9FF', '#A29BFE', '#FD79A8',
        '#FDCB6E', '#6C5CE7', '#00B894', '#E17055', '#B2BEC3'
    ];
    
    // 绘制饼状图（带指示线）
    drawRankingPieChart(ranking, colors);
    
    // 渲染排行榜
    rankingList.innerHTML = ranking.map((item, index) => {
        const categoryInfo = getCategoryInfo(chartType, item.category);
        const color = colors[index % colors.length];
        return `
            <div class="ranking-item">
                <div class="ranking-color-dot" style="background: ${color}"></div>
                <div class="ranking-icon">${categoryInfo.icon}</div>
                <div class="ranking-info">
                    <div class="ranking-name">${categoryInfo.label}</div>
                    <div class="ranking-bar">
                        <div class="ranking-bar-fill" style="width: ${item.percent}%; background: ${color}"></div>
                    </div>
                </div>
                <div class="ranking-amount">
                    ${formatMoney(item.amount)}
                    <span class="ranking-percent">${item.percent.toFixed(1)}%</span>
                </div>
            </div>
        `;
    }).join('');
}

// 绘制排行榜饼状图
function drawRankingPieChart(ranking, colors) {
    const canvas = document.getElementById('rankingPieChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 130;
    const innerRadius = 70;
    const lineStartRadius = radius + 10;  // 指示线起点
    const lineEndRadius = radius + 50;    // 指示线终点
    const labelOffset = 10;                // 文字距离线终点的距离
    
    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (!ranking || ranking.length === 0) {
        // 绘制空状态
        ctx.fillStyle = '#e0e0e0';
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#999999';
        ctx.font = '14px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(t('chart.noData'), centerX, centerY);
        return;
    }
    
    // 第一遍：绘制饼状图扇形
    let currentAngle = -Math.PI / 2; // 从顶部开始
    const slices = []; // 保存扇形信息用于绘制指示线
    
    ranking.forEach((item, index) => {
        const categoryInfo = getCategoryInfo(chartType, item.category);
        const sliceAngle = (item.percent / 100) * 2 * Math.PI;
        const middleAngle = currentAngle + sliceAngle / 2;
        
        // 保存扇形信息
        slices.push({
            middleAngle,
            categoryInfo,
            item,
            color: colors[index % colors.length]
        });
        
        // 绘制扇形
        ctx.fillStyle = colors[index % colors.length];
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fill();
        
        // 绘制边框
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        currentAngle += sliceAngle;
    });
    
    // 绘制中心圆（制造环形图效果）
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(centerX, centerY, innerRadius, 0, Math.PI * 2);
    ctx.fill();
    
    // 在中心显示总计
    const total = ranking.reduce((sum, item) => sum + item.amount, 0);
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(t('chart.total'), centerX, centerY - 12);
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText(formatMoney(total), centerX, centerY + 12);
    
    // 第二遍：绘制指示线和标签（防重叠处理）
    
    // 预处理：计算所有标签的初始位置
    const labelData = slices.map((slice) => {
        const { middleAngle, categoryInfo, item, color } = slice;
        
        // 计算指示线起点（扇形外边缘）
        const lineStartX = centerX + Math.cos(middleAngle) * lineStartRadius;
        const lineStartY = centerY + Math.sin(middleAngle) * lineStartRadius;
        
        // 计算指示线转折点
        const lineMidX = centerX + Math.cos(middleAngle) * lineEndRadius;
        const lineMidY = centerY + Math.sin(middleAngle) * lineEndRadius;
        
        // 判断标签在左侧还是右侧
        const isRightSide = Math.cos(middleAngle) > 0;
        
        return {
            middleAngle,
            categoryInfo,
            item,
            color,
            lineStartX,
            lineStartY,
            lineMidX,
            lineMidY: lineMidY,  // 初始Y位置
            adjustedY: lineMidY, // 调整后的Y位置
            isRightSide
        };
    });
    
    // 防重叠处理：分别处理左侧和右侧的标签
    const leftLabels = labelData.filter(d => !d.isRightSide).sort((a, b) => a.lineMidY - b.lineMidY);
    const rightLabels = labelData.filter(d => d.isRightSide).sort((a, b) => a.lineMidY - b.lineMidY);
    
    const minLabelGap = 32; // 标签之间的最小间距（增加到32px）
    const labelHeight = 24; // 标签高度（考虑两行文字：类别名+百分比）
    
    // 调整左侧标签位置
    adjustLabelPositions(leftLabels, minLabelGap, labelHeight, canvas.height);
    
    // 调整右侧标签位置
    adjustLabelPositions(rightLabels, minLabelGap, labelHeight, canvas.height);
    
    // 绘制所有指示线和标签
    labelData.forEach((data) => {
        const { 
            categoryInfo, item, color, 
            lineStartX, lineStartY, 
            lineMidX, adjustedY, 
            isRightSide 
        } = data;
        
        // 水平延伸线的终点
        const lineEndX = lineMidX + (isRightSide ? 30 : -30);
        const lineEndY = adjustedY;
        
        // 绘制指示线（三段式）
        ctx.beginPath();
        ctx.moveTo(lineStartX, lineStartY);
        ctx.lineTo(lineMidX, lineMidX === lineStartX ? lineStartY : adjustedY); // 转折点使用调整后的Y
        ctx.lineTo(lineEndX, lineEndY);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // 在起点绘制小圆点
        ctx.beginPath();
        ctx.arc(lineStartX, lineStartY, 3, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        
        // 绘制标签文字
        const labelX = lineEndX + (isRightSide ? labelOffset : -labelOffset);
        const labelY = lineEndY;
        
        ctx.textAlign = isRightSide ? 'left' : 'right';
        ctx.textBaseline = 'middle';
        
        // 绘制类别名称
        ctx.fillStyle = '#000000';
        ctx.font = 'bold 13px sans-serif';
        ctx.fillText(`${categoryInfo.icon} ${categoryInfo.label}`, labelX, labelY - 8);
        
        // 绘制百分比
        ctx.font = '12px sans-serif';
        ctx.fillStyle = '#666666';
        ctx.fillText(`${item.percent.toFixed(1)}%`, labelX, labelY + 8);
    });
}

// 调整标签位置以防止重叠
function adjustLabelPositions(labels, minGap, labelHeight, canvasHeight) {
    if (labels.length === 0) return;
    
    const topMargin = 15;
    const bottomMargin = 15;
    const maxY = canvasHeight - bottomMargin;
    const minY = topMargin;
    
    // 初始化调整后的位置
    labels.forEach(label => {
        label.adjustedY = label.lineMidY;
    });
    
    // 第一轮：激进的均匀分布调整（如果标签太密集）
    const totalRequiredSpace = labels.length * minGap;
    const availableSpace = maxY - minY;
    
    if (totalRequiredSpace > availableSpace * 0.8) {
        // 标签太多，采用均匀分布
        const spacing = availableSpace / (labels.length + 1);
        labels.forEach((label, i) => {
            label.adjustedY = minY + spacing * (i + 1);
        });
    } else {
        // 第二轮：迭代调整，增加到20次迭代
        for (let iteration = 0; iteration < 20; iteration++) {
            let hasOverlap = false;
            let maxAdjustment = 0;
            
            // 从上到下检查相邻标签
            for (let i = 0; i < labels.length - 1; i++) {
                const current = labels[i];
                const next = labels[i + 1];
                
                const gap = next.adjustedY - current.adjustedY;
                
                if (gap < minGap) {
                    hasOverlap = true;
                    
                    // 使用更激进的调整策略
                    const deficit = minGap - gap;
                    maxAdjustment = Math.max(maxAdjustment, deficit);
                    
                    // 根据位置决定调整比例
                    // 如果靠近边界，另一边多承担
                    let upwardRatio = 0.5;
                    let downwardRatio = 0.5;
                    
                    if (current.adjustedY - deficit / 2 < minY) {
                        // 上方空间不足，多向下调整
                        upwardRatio = 0.2;
                        downwardRatio = 0.8;
                    } else if (next.adjustedY + deficit / 2 > maxY) {
                        // 下方空间不足，多向上调整
                        upwardRatio = 0.8;
                        downwardRatio = 0.2;
                    }
                    
                    // 应用调整
                    current.adjustedY -= deficit * upwardRatio;
                    next.adjustedY += deficit * downwardRatio;
                }
            }
            
            // 如果没有重叠或调整量很小，退出循环
            if (!hasOverlap || maxAdjustment < 0.1) break;
            
            // 每次迭代后确保标签在范围内
            labels.forEach(label => {
                if (label.adjustedY < minY) label.adjustedY = minY;
                if (label.adjustedY > maxY) label.adjustedY = maxY;
            });
        }
    }
    
    // 第三轮：强制修正重叠（自上而下）
    for (let i = 0; i < labels.length - 1; i++) {
        const current = labels[i];
        const next = labels[i + 1];
        
        if (next.adjustedY - current.adjustedY < minGap) {
            // 强制设置下一个标签的位置
            next.adjustedY = current.adjustedY + minGap;
        }
    }
    
    // 第四轮：反向修正（自下而上）
    for (let i = labels.length - 1; i > 0; i--) {
        const current = labels[i];
        const prev = labels[i - 1];
        
        // 如果当前标签超出底部边界
        if (current.adjustedY > maxY) {
            current.adjustedY = maxY;
        }
        
        // 确保与上一个标签的间距
        if (current.adjustedY - prev.adjustedY < minGap) {
            prev.adjustedY = current.adjustedY - minGap;
        }
    }
    
    // 最终边界检查
    labels.forEach(label => {
        if (label.adjustedY < minY) label.adjustedY = minY;
        if (label.adjustedY > maxY) label.adjustedY = maxY;
    });
}

// ========== 工具函数 ========== 

// 保存记录
function saveRecord(record) {
    const records = getRecords();
    records.push(record);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

// 获取所有记录
function getRecords() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

// 删除记录
function deleteRecord(id) {
    const records = getRecords().filter(record => record.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    
    loadDetailData();
    showToast(t('detail.deleteSuccess'));
}

// 获取分类信息
function getCategoryInfo(type, categoryValue) {
    // 先查找自定义分类
    const customCategories = getCustomCategories(type);
    const customCat = customCategories.find(cat => cat.value === categoryValue);
    if (customCat) return customCat;
    
    // 再查找默认分类
    const categoryList = categories[type];
    const cat = categoryList.find(cat => cat.value === categoryValue) || categoryList[categoryList.length - 1];
    
    // 返回带翻译标签的分类信息
    return {
        ...cat,
        label: getCategoryLabel(type, cat.value)
    };
}

// 显示提示
function showToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        z-index: 10000;
        font-size: 14px;
        animation: fadeIn 0.3s ease-out;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 2000);
}

// ========== 预算页面 ========== 
const BUDGET_KEY = 'monthly_budget';

function initBudgetPage() {
    loadBudgetData();
    
    // 编辑预算按钮
    const editBtn = document.getElementById('editBudgetBtn');
    editBtn.addEventListener('click', openBudgetEditModal);
    
    // 编辑预算弹窗
    initBudgetEditModal();
    
    // 添加固定支出按钮
    const addFixedBtn = document.getElementById('addFixedExpense');
    addFixedBtn.addEventListener('click', () => openFixedExpenseModal());
    
    // 初始化固定支出弹窗
    initFixedExpenseModal();
    
    // 加载固定支出列表
    renderFixedExpenseList();
}

function loadBudgetData() {
    const now = new Date();
    const currentBudgetMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    
    // 获取预算
    const budget = getMonthlyBudget(currentBudgetMonth);
    
    // 获取当月记录
    const records = getRecords().filter(r => r.date.startsWith(currentBudgetMonth));
    
    // 计算支出
    let expense = 0;
    
    records.forEach(record => {
        if (record.type === 'expense') {
            expense += record.amount;
        }
    });
    
    // 加上月固定支出
    const fixedExpenses = getFixedExpenses();
    const fixedExpenseTotal = fixedExpenses.reduce((sum, item) => sum + item.amount, 0);
    expense += fixedExpenseTotal;
    
    // 结余 = 预算 - 支出
    const balance = budget - expense;
    
    // 更新账单显示
    document.getElementById('budgetIncome').textContent = formatMoney(budget); // 显示预算
    document.getElementById('budgetExpense').textContent = formatMoney(expense);
    document.getElementById('budgetBalance').textContent = formatMoney(balance);
    
    // 剩余预算
    const remaining = budget - expense;
    
    // 更新预算显示
    document.getElementById('budgetRemaining').textContent = formatMoney(remaining);
    document.getElementById('budgetTotal').textContent = formatMoney(budget);
    document.getElementById('budgetSpent').textContent = formatMoney(expense);
    
    // 月度预算标题 - 使用格式化模板
    const monthBudgetFormat = t('budget.monthBudgetFormat');
    const monthText = monthBudgetFormat.replace('{month}', now.getMonth() + 1);
    document.getElementById('budgetMonthText').textContent = monthText;
    
    // 绘制饼状图
    drawBudgetPieChart(expense, remaining > 0 ? remaining : 0);
}

// 绘制预算饼状图
function drawBudgetPieChart(spent, remaining) {
    const canvas = document.getElementById('budgetPieChart');
    const ctx = canvas.getContext('2d');
    const centerX = 75;
    const centerY = 75;
    const radius = 60;
    
    // 清空画布
    ctx.clearRect(0, 0, 150, 150);
    
    const total = spent + remaining;
    
    if (total === 0) {
        // 没有数据，绘制灰色圆
        ctx.fillStyle = '#e0e0e0';
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();
        
        // 显示文字
        ctx.fillStyle = '#999999';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(t('budget.noBudget'), centerX, centerY);
        return;
    }
    
    const spentAngle = (spent / total) * Math.PI * 2;
    
    // 绘制已支出部分（黄色）
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, -Math.PI / 2, -Math.PI / 2 + spentAngle);
    ctx.closePath();
    ctx.fill();
    
    // 绘制剩余部分（灰色）
    if (remaining > 0) {
        ctx.fillStyle = '#e0e0e0';
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, -Math.PI / 2 + spentAngle, -Math.PI / 2 + Math.PI * 2);
        ctx.closePath();
        ctx.fill();
    }
    
    // 绘制中心白色圆（形成圆环效果）
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.6, 0, Math.PI * 2);
    ctx.fill();
    
    // 显示百分比
    const percentage = ((spent / total) * 100).toFixed(0);
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${percentage}%`, centerX, centerY);
}

// 获取月度预算
function getMonthlyBudget(month) {
    const budgets = JSON.parse(localStorage.getItem(BUDGET_KEY) || '{}');
    return budgets[month] || 0;
}

// 设置月度预算
function setMonthlyBudget(month, amount) {
    const budgets = JSON.parse(localStorage.getItem(BUDGET_KEY) || '{}');
    budgets[month] = amount;
    localStorage.setItem(BUDGET_KEY, JSON.stringify(budgets));
}

// 初始化编辑预算弹窗
function initBudgetEditModal() {
    const overlay = document.getElementById('budgetEditOverlay');
    const closeBtn = document.getElementById('closeBudgetEdit');
    const confirmBtn = document.getElementById('confirmBudget');
    const input = document.getElementById('budgetAmountInput');
    
    closeBtn.addEventListener('click', closeBudgetEditModal);
    
    confirmBtn.addEventListener('click', () => {
        const amount = parseFloat(input.value);
        if (!amount || amount <= 0) {
            showToast(t('add.inputAmount'));
            return;
        }
        
        const now = new Date();
        const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
        setMonthlyBudget(month, amount);
        
        closeBudgetEditModal();
        loadBudgetData();
        showToast(t('budget.budgetSet'));
    });
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeBudgetEditModal();
        }
    });
}

function openBudgetEditModal() {
    const overlay = document.getElementById('budgetEditOverlay');
    const input = document.getElementById('budgetAmountInput');
    
    const now = new Date();
    const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const currentBudget = getMonthlyBudget(month);
    
    input.value = currentBudget > 0 ? currentBudget : '';
    
    overlay.classList.add('show');
    setTimeout(() => {
        overlay.classList.add('active');
    }, 10);
}

function closeBudgetEditModal() {
    const overlay = document.getElementById('budgetEditOverlay');
    overlay.classList.remove('active');
    setTimeout(() => {
        overlay.classList.remove('show');
    }, 300);
}

// ========== 月固定支出管理 ==========
// 获取固定支出
function getFixedExpenses() {
    const data = localStorage.getItem(FIXED_EXPENSES_KEY);
    return data ? JSON.parse(data) : [];
}

// 保存固定支出
function saveFixedExpense(expense) {
    const expenses = getFixedExpenses();
    expenses.push(expense);
    localStorage.setItem(FIXED_EXPENSES_KEY, JSON.stringify(expenses));
}

// 删除固定支出
function deleteFixedExpense(id) {
    const expenses = getFixedExpenses();
    const filtered = expenses.filter(item => item.id !== id);
    localStorage.setItem(FIXED_EXPENSES_KEY, JSON.stringify(filtered));
}

// 渲染固定支出列表
function renderFixedExpenseList() {
    const list = document.getElementById('fixedExpenseList');
    if (!list) return;
    
    const expenses = getFixedExpenses();
    
    if (expenses.length === 0) {
        list.innerHTML = `<div class="fixed-expense-empty">${t('budget.noFixedExpense')}</div>`;
        return;
    }
    
    list.innerHTML = expenses.map(item => `
        <div class="fixed-expense-item">
            <div class="fixed-expense-info">
                <div class="fixed-expense-name">${item.name}</div>
            </div>
            <div class="fixed-expense-amount">${formatMoney(item.amount)}</div>
            <button class="fixed-expense-delete" onclick="handleDeleteFixedExpense('${item.id}')">${t('common.delete')}</button>
        </div>
    `).join('');
}

// 删除固定支出处理
window.handleDeleteFixedExpense = function(id) {
    if (confirm(t('budget.confirmDelete'))) {
        deleteFixedExpense(id);
        renderFixedExpenseList();
        loadBudgetData(); // 重新计算预算
        showToast(t('budget.deleteSuccess'));
    }
}

// 打开添加/编辑固定支出弹窗
function openFixedExpenseModal(expense = null) {
    const overlay = document.getElementById('fixedExpenseOverlay');
    const titleElement = document.getElementById('fixedExpenseModalTitle');
    const nameInput = document.getElementById('fixedExpenseName');
    const amountInput = document.getElementById('fixedExpenseAmount');
    
    if (expense) {
        titleElement.textContent = t('budget.editFixedExpense');
        nameInput.value = expense.name;
        amountInput.value = expense.amount;
        overlay.dataset.editId = expense.id;
    } else {
        titleElement.textContent = t('budget.addFixedExpense');
        nameInput.value = '';
        amountInput.value = '';
        delete overlay.dataset.editId;
    }
    
    // 更新占位符
    nameInput.placeholder = t('budget.expenseNamePlaceholder');
    amountInput.placeholder = t('budget.enterAmount');
    
    overlay.classList.add('show');
    setTimeout(() => {
        overlay.classList.add('active');
        nameInput.focus();
    }, 10);
}

// 关闭固定支出弹窗
function closeFixedExpenseModal() {
    const overlay = document.getElementById('fixedExpenseOverlay');
    overlay.classList.remove('active');
    setTimeout(() => {
        overlay.classList.remove('show');
    }, 300);
}

// 初始化固定支出弹窗
function initFixedExpenseModal() {
    const overlay = document.getElementById('fixedExpenseOverlay');
    const closeBtn = document.getElementById('closeFixedExpense');
    const confirmBtn = document.getElementById('confirmFixedExpense');
    
    closeBtn.addEventListener('click', closeFixedExpenseModal);
    
    confirmBtn.addEventListener('click', () => {
        const nameInput = document.getElementById('fixedExpenseName');
        const amountInput = document.getElementById('fixedExpenseAmount');
        
        const name = nameInput.value.trim();
        const amount = parseFloat(amountInput.value);
        
        if (!name) {
            showToast(t('budget.enterName'));
            return;
        }
        
        if (!amount || amount <= 0) {
            showToast(t('budget.enterValidAmount'));
            return;
        }
        
        const expense = {
            id: overlay.dataset.editId || Date.now().toString(),
            name: name,
            amount: amount,
            createdAt: Date.now()
        };
        
        if (overlay.dataset.editId) {
            // 编辑模式：先删除再添加
            deleteFixedExpense(overlay.dataset.editId);
        }
        
        saveFixedExpense(expense);
        renderFixedExpenseList();
        loadBudgetData(); // 重新计算预算
        closeFixedExpenseModal();
        showToast(t('budget.fixedExpenseAdded'));
    });
    
    // 点击遮罩关闭
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeFixedExpenseModal();
        }
    });
}

// ========== 我的页面 ========== 
function initMePage() {
    // 更新当前语言显示
    updateCurrentLanguageDisplay();
    
    // 更新通知时间显示
    updateNotificationTimeDisplay();
    
    // 切换语言
    const languageSetting = document.getElementById('languageSetting');
    languageSetting.addEventListener('click', openLanguageModal);
    
    // 定时通知设置
    const notificationSetting = document.getElementById('notificationSetting');
    notificationSetting.addEventListener('click', openTimePicker);
    
    // 震动开关
    const vibrationToggle = document.getElementById('vibrationToggle');
    const vibrationEnabled = localStorage.getItem('vibration_enabled') === 'true';
    vibrationToggle.checked = vibrationEnabled;
    vibrationToggle.addEventListener('change', (e) => {
        localStorage.setItem('vibration_enabled', e.target.checked);
        if (e.target.checked) {
            callAndroid('vib');
        }
    });
    
    // 邀请好友
    const inviteFriend = document.getElementById('inviteFriend');
    inviteFriend.addEventListener('click', () => {
        callAndroid('invite');
    });
    
    // 给个好评
    const rateApp = document.getElementById('rateApp');
    rateApp.addEventListener('click', () => {
        callAndroid('show_comment');
    });
    
    // 导出数据
    const exportDataBtn = document.getElementById('exportDataBtn');
    exportDataBtn.addEventListener('click', exportAllData);
    
    // 初始化语言选择弹窗
    initLanguageModal();
    
    // 初始化时间选择器
    initTimePicker();
}

// 调用Android接口
function callAndroid(command) {
    try {
        if (typeof Android_CY !== 'undefined' && Android_CY.call) {
            Android_CY.call(command);
        } else {
            console.log('Android接口调用:', command);
        }
    } catch (error) {
        console.error('Android接口调用失败:', error);
    }
}

// 触发震动（如果开启）
function triggerVibration() {
    const vibrationEnabled = localStorage.getItem('vibration_enabled') === 'true';
    if (vibrationEnabled) {
        callAndroid('vib');
    }
}

// 更新通知时间显示
function updateNotificationTimeDisplay() {
    const notificationTime = localStorage.getItem('notification_time');
    const display = document.getElementById('notificationTime');
    if (display) {
        if (notificationTime) {
            display.textContent = notificationTime;
        } else {
            display.textContent = t('me.notificationTime');
        }
    }
}

// 更新当前语言显示
function updateCurrentLanguageDisplay() {
    const langs = getAvailableLanguages();
    const current = getCurrentLanguage();
    const currentLangObj = langs.find(l => l.code === current);
    const display = document.getElementById('currentLangName');
    if (display && currentLangObj) {
        display.textContent = currentLangObj.name;
    }
}

// 初始化语言选择弹窗
function initLanguageModal() {
    const overlay = document.getElementById('languageOverlay');
    const closeBtn = document.getElementById('closeLangModal');
    const languageList = document.getElementById('languageList');
    
    // 生成语言选项
    const langs = getAvailableLanguages();
    const currentLang = getCurrentLanguage();
    
    languageList.innerHTML = langs.map(lang => {
        const isActive = lang.code === currentLang ? 'active' : '';
        return `
            <div class="language-option ${isActive}" data-lang="${lang.code}">
                <span class="lang-name">${lang.name}</span>
                <span class="lang-check">✓</span>
            </div>
        `;
    }).join('');
    
    // 点击语言选项
    languageList.querySelectorAll('.language-option').forEach(option => {
        option.addEventListener('click', () => {
            const langCode = option.getAttribute('data-lang');
            switchLanguage(langCode);
        });
    });
    
    closeBtn.addEventListener('click', closeLanguageModal);
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeLanguageModal();
        }
    });
}

function openLanguageModal() {
    const overlay = document.getElementById('languageOverlay');
    overlay.classList.add('show');
    setTimeout(() => {
        overlay.classList.add('active');
    }, 10);
}

function closeLanguageModal() {
    const overlay = document.getElementById('languageOverlay');
    overlay.classList.remove('active');
    setTimeout(() => {
        overlay.classList.remove('show');
    }, 300);
}

// 导出所有数据
function exportAllData() {

    showToast(t('me.notSupport'));
    return;

    const records = getRecords();
    
    if (records.length === 0) {
        showToast(t('me.noData'));
        return;
    }
    
    const dataStr = JSON.stringify(records, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `记账数据_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    showToast(t('me.exportSuccess'));
}

// ========== 时间选择器 ==========
function initTimePicker() {
    const overlay = document.getElementById('timePickerOverlay');
    const hourColumn = document.getElementById('hourColumn');
    const minuteColumn = document.getElementById('minuteColumn');
    const cancelBtn = document.getElementById('timePickerCancel');
    const confirmBtn = document.getElementById('timePickerConfirm');
    
    let tempHour, tempMinute;
    
    // 生成小时选项（0-23）
    const hourOptions = hourColumn.querySelector('.picker-options');
    for (let hour = 0; hour <= 23; hour++) {
        const option = document.createElement('div');
        option.className = 'picker-option';
        option.textContent = String(hour).padStart(2, '0');
        option.dataset.value = hour;
        hourOptions.appendChild(option);
    }
    
    // 生成分钟选项（0-59）
    const minuteOptions = minuteColumn.querySelector('.picker-options');
    for (let minute = 0; minute <= 59; minute++) {
        const option = document.createElement('div');
        option.className = 'picker-option';
        option.textContent = String(minute).padStart(2, '0');
        option.dataset.value = minute;
        minuteOptions.appendChild(option);
    }
    
    // 滚动事件处理
    function handleScroll(column, type) {
        const options = column.querySelectorAll('.picker-option');
        const columnRect = column.getBoundingClientRect();
        const centerY = columnRect.top + columnRect.height / 2;
        
        let closestOption = null;
        let minDistance = Infinity;
        
        options.forEach(option => {
            const optionRect = option.getBoundingClientRect();
            const optionCenterY = optionRect.top + optionRect.height / 2;
            const distance = Math.abs(centerY - optionCenterY);
            
            if (distance < minDistance) {
                minDistance = distance;
                closestOption = option;
            }
            
            option.classList.remove('selected');
        });
        
        if (closestOption) {
            closestOption.classList.add('selected');
            if (type === 'hour') {
                tempHour = parseInt(closestOption.dataset.value);
            } else {
                tempMinute = parseInt(closestOption.dataset.value);
            }
        }
    }
    
    hourColumn.addEventListener('scroll', () => handleScroll(hourColumn, 'hour'));
    minuteColumn.addEventListener('scroll', () => handleScroll(minuteColumn, 'minute'));
    
    // 初始滚动到当前选中位置后触发选择
    function initScrollPosition() {
        setTimeout(() => {
            handleScroll(hourColumn, 'hour');
            handleScroll(minuteColumn, 'minute');
        }, 100);
    }
    
    // 取消按钮
    cancelBtn.addEventListener('click', closeTimePicker);
    
    // 确认按钮
    confirmBtn.addEventListener('click', () => {
        const timeStr = `${String(tempHour).padStart(2, '0')}:${String(tempMinute).padStart(2, '0')}`;
        localStorage.setItem('notification_time', timeStr);
        updateNotificationTimeDisplay();
        closeTimePicker();
        
        // 调用Android接口 - 格式: notTime_小时_分钟_通知_提示文字
        const hour = String(tempHour).padStart(2, '0');
        const minute = String(tempMinute).padStart(2, '0');
        const label = t('me.notificationLabel');
        const message = t('me.notificationMessage');
        callAndroid(`notTime_${hour}_${minute}_${label}_${message}`);
        
        showToast(t('me.notificationSet'));
    });
    
    // 点击遮罩关闭
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeTimePicker();
        }
    });
    
    // 存储初始化函数以便重新调用
    overlay._initScrollPosition = initScrollPosition;
}

function openTimePicker() {
    const overlay = document.getElementById('timePickerOverlay');
    const hourColumn = document.getElementById('hourColumn');
    const minuteColumn = document.getElementById('minuteColumn');
    
    // 获取当前设置的时间或默认时间
    const savedTime = localStorage.getItem('notification_time');
    let defaultHour = 9;
    let defaultMinute = 0;
    
    if (savedTime) {
        const [h, m] = savedTime.split(':');
        defaultHour = parseInt(h);
        defaultMinute = parseInt(m);
    }
    
    // 滚动到指定位置
    const hourOptions = hourColumn.querySelectorAll('.picker-option');
    const minuteOptions = minuteColumn.querySelectorAll('.picker-option');
    
    const targetHourOption = Array.from(hourOptions).find(opt => parseInt(opt.dataset.value) === defaultHour);
    const targetMinuteOption = Array.from(minuteOptions).find(opt => parseInt(opt.dataset.value) === defaultMinute);
    
    if (targetHourOption) {
        const offsetTop = targetHourOption.offsetTop - hourColumn.offsetHeight / 2 + targetHourOption.offsetHeight / 2;
        hourColumn.scrollTop = offsetTop;
    }
    
    if (targetMinuteOption) {
        const offsetTop = targetMinuteOption.offsetTop - minuteColumn.offsetHeight / 2 + targetMinuteOption.offsetHeight / 2;
        minuteColumn.scrollTop = offsetTop;
    }
    
    // 显示弹窗
    overlay.classList.add('show');
    setTimeout(() => {
        overlay.classList.add('active');
        if (overlay._initScrollPosition) {
            overlay._initScrollPosition();
        }
    }, 10);
}

function closeTimePicker() {
    const overlay = document.getElementById('timePickerOverlay');
    overlay.classList.remove('active');
    setTimeout(() => {
        overlay.classList.remove('show');
    }, 300);
}

// ========== 用户引导系统 ==========
let currentGuideStep = 0;

function getGuideSteps() {
    return [
        {
            target: '.add-tab',
            title: t('guide.welcome'),
            text: t('guide.addRecord'),
            position: 'top',
            action: 'click' // 点击+按钮进入下一步
        },
        {
            target: '.category-btn:not(.add-category-btn-grid)',
            title: t('guide.selectCategory'),
            text: t('guide.selectCategoryDesc'),
            position: 'bottom',
            page: 'addPage',
            action: 'auto' // 点击分类按钮自动进入下一步
        },
        {
            target: '#calcEqual',
            title: t('guide.saveRecord'),
            text: t('guide.saveRecordDesc'),
            position: 'top',
            page: 'addPage',
            waitForCalculator: true,
            autoInput: '40', // 自动输入40
            action: 'auto' // 点击完成按钮自动进入下一步
        },
        {
            target: '.detail-item-wrapper',
            title: t('guide.manageRecord'),
            text: t('guide.manageRecordDesc'),
            position: 'bottom',
            page: 'detailPage',
            action: 'complete' // 最后一步
        }
    ];
}

function initGuide() {
    // 检查是否已经完成引导
    const hasCompletedGuide = localStorage.getItem('guide_completed');
    if (hasCompletedGuide === 'true') {
        return;
    }
    
    // 等待页面完全加载后显示引导
    setTimeout(() => {
        showGuide();
    }, 500);
}

function showGuide() {
    const overlay = document.getElementById('guideOverlay');
    const skipBtn = document.getElementById('guideSkip');
    const nextBtn = document.getElementById('guideNext');
    const dotsContainer = document.getElementById('guideDots');
    
    // 获取引导步骤
    const steps = getGuideSteps();
    
    // 创建指示点
    dotsContainer.innerHTML = steps.map((_, index) => 
        `<div class="guide-dot ${index === 0 ? 'active' : ''}"></div>`
    ).join('');
    
    // 绑定事件
    skipBtn.onclick = skipGuide;
    nextBtn.onclick = nextGuideStep;
    
    // 更新跳过按钮文本
    skipBtn.textContent = t('guide.skip');
    
    // 显示第一步
    currentGuideStep = 0;
    updateGuideStep();
    
    overlay.classList.add('show');
    setTimeout(() => {
        overlay.classList.add('active');
    }, 10);
}

function updateGuideStep() {
    const steps = getGuideSteps();
    const step = steps[currentGuideStep];
    
    console.log('更新引导步骤:', currentGuideStep + 1, '/', steps.length);
    
    // 如果需要切换页面
    if (step.page) {
        switchPage(step.page);
        // 等待页面切换完成和内容渲染
        setTimeout(() => {
            positionGuide();
        }, 500);
    } else {
        positionGuide();
    }
}

function positionGuide() {
    const steps = getGuideSteps();
    const step = steps[currentGuideStep];
    
    // 如果需要等待计算器显示
    if (step.waitForCalculator) {
        const calculator = document.getElementById('calculatorOverlay');
        if (!calculator || !calculator.classList.contains('show')) {
            // 计算器还没有显示，等待一段时间后重试
            setTimeout(() => {
                positionGuide();
            }, 200);
            return;
        }
    }
    
    // 清除之前的高亮类
    const previousHighlighted = document.querySelector('.guide-target-highlighted');
    if (previousHighlighted) {
        previousHighlighted.classList.remove('guide-target-highlighted');
    }
    
    const target = document.querySelector(step.target);
    
    if (!target) {
        console.error('引导目标未找到:', step.target);
        // 如果是等待计算器的步骤，继续等待
        if (step.waitForCalculator) {
            setTimeout(() => {
                positionGuide();
            }, 200);
            return;
        }
        nextGuideStep();
        return;
    }
    
    // 给目标元素添加高亮类，提升z-index
    target.classList.add('guide-target-highlighted');
    
    console.log('引导步骤', currentGuideStep + 1, '目标元素:', step.target, target);
    
    // 为目标元素添加点击监听（步骤1：点击+按钮）
    if (step.action === 'click') {
        const clickHandler = () => {
            target.removeEventListener('click', clickHandler);
            setTimeout(() => {
                nextGuideStep();
            }, 300);
        };
        target.addEventListener('click', clickHandler);
    }
    
    // 如果有自动输入值（步骤3：自动输入40）
    if (step.autoInput) {
        setTimeout(() => {
            calcExpression = step.autoInput;
            updateCalcDisplay();
            // 等号按钮变为"完成"
            const equalBtn = document.getElementById('calcEqual');
            if (equalBtn) {
                equalBtn.textContent = t('add.complete');
                isReadyToSave = true; // 设置为可保存状态
            }
        }, 300);
    }
    
    const highlight = document.querySelector('.guide-highlight');
    const tooltip = document.querySelector('.guide-tooltip');
    const titleElement = document.getElementById('guideTitle');
    const textElement = document.getElementById('guideText');
    const nextBtn = document.getElementById('guideNext');
    
    // 更新文本
    titleElement.textContent = step.title;
    textElement.textContent = step.text;
    
    // 更新按钮显示状态
    if (step.action === 'complete') {
        // 最后一步：显示"完成"按钮
        nextBtn.textContent = t('guide.complete');
        nextBtn.style.display = 'block';
    } else {
        // 其他步骤：隐藏"下一步"按钮，用户通过点击高亮元素进入下一步
        nextBtn.style.display = 'none';
    }
    
    // 更新指示点
    const dots = document.querySelectorAll('.guide-dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentGuideStep);
    });
    
    // 获取目标位置
    const rect = target.getBoundingClientRect();
    
    // 设置高亮框位置
    highlight.style.top = `${rect.top - 8}px`;
    highlight.style.left = `${rect.left - 8}px`;
    highlight.style.width = `${rect.width + 16}px`;
    highlight.style.height = `${rect.height + 16}px`;
    
    // 设置提示框位置
    const spacing = 20;
    
    // 计算提示框应该显示的位置
    tooltip.style.left = '50%';
    tooltip.style.transform = 'translateX(-50%)';
    
    if (step.position === 'top') {
        // 在目标上方
        tooltip.style.top = 'auto';
        tooltip.style.bottom = `${window.innerHeight - rect.top + spacing}px`;
    } else if (step.position === 'bottom') {
        // 在目标下方
        tooltip.style.top = `${rect.bottom + spacing}px`;
        tooltip.style.bottom = 'auto';
    }
    
    // 确保提示框不超出屏幕
    setTimeout(() => {
        const tooltipRect = tooltip.getBoundingClientRect();
        
        // 如果提示框超出顶部，改为显示在目标下方
        if (tooltipRect.top < 20) {
            tooltip.style.top = `${rect.bottom + spacing}px`;
            tooltip.style.bottom = 'auto';
        }
        
        // 如果提示框超出底部，改为显示在目标上方
        if (tooltipRect.bottom > window.innerHeight - 20) {
            tooltip.style.top = 'auto';
            tooltip.style.bottom = `${window.innerHeight - rect.top + spacing}px`;
        }
        
        // 如果提示框超出左右边界
        if (tooltipRect.left < 20) {
            tooltip.style.left = '20px';
            tooltip.style.transform = 'none';
        } else if (tooltipRect.right > window.innerWidth - 20) {
            tooltip.style.left = 'auto';
            tooltip.style.right = '20px';
            tooltip.style.transform = 'none';
        }
    }, 50);
}

function nextGuideStep() {
    currentGuideStep++;
    const steps = getGuideSteps();
    
    if (currentGuideStep >= steps.length) {
        completeGuide();
    } else {
        updateGuideStep();
    }
}

function skipGuide() {
    completeGuide();
}

function completeGuide() {
    const overlay = document.getElementById('guideOverlay');
    
    // 清除高亮类
    const highlighted = document.querySelector('.guide-target-highlighted');
    if (highlighted) {
        highlighted.classList.remove('guide-target-highlighted');
    }
    
    overlay.classList.remove('active');
    setTimeout(() => {
        overlay.classList.remove('show');
    }, 300);
    
    // 保存完成状态
    localStorage.setItem('guide_completed', 'true');
    
    // 显示隐私声明（延迟500ms让引导动画结束）
    setTimeout(() => {
        showPrivacyNotice();
    }, 500);
}

function switchPage(pageId) {
    // 切换到指定页面
    const pages = document.querySelectorAll('.page');
    const tabs = document.querySelectorAll('.tab-item');
    
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    tabs.forEach(tab => {
        tab.classList.remove('active');
        // 更新图标
        const iconName = tab.getAttribute('data-icon');
        if (iconName) {
            const img = tab.querySelector('.tab-icon-img');
            if (img) {
                if (tab.getAttribute('data-page') === pageId) {
                    img.src = `img/${iconName}-select.png`;
                } else {
                    img.src = `img/${iconName}.png`;
                }
            }
        }
    });
    
    const targetPage = document.getElementById(pageId);
    const targetTab = document.querySelector(`[data-page="${pageId}"]`);
    
    if (targetPage) targetPage.classList.add('active');
    if (targetTab) targetTab.classList.add('active');
    
    // 根据页面加载数据
    if (pageId === 'detailPage') {
        loadDetailData();
    } else if (pageId === 'addPage') {
        // 记账页面：重新渲染分类网格
        renderCategoryGrid();
    }
}

// ========== 隐私声明 ========== 

function initPrivacyNotice() {
    const privacyConfirmBtn = document.getElementById('privacyConfirm');
    if (privacyConfirmBtn) {
        privacyConfirmBtn.addEventListener('click', closePrivacyNotice);
    }
}

function showPrivacyNotice() {
    // 检查是否已经显示过隐私声明
    const privacyViewed = localStorage.getItem('privacy_viewed');
    if (privacyViewed === 'true') {
        return;
    }
    
    const overlay = document.getElementById('privacyOverlay');
    if (overlay) {
        overlay.classList.add('active');
    }
}

function closePrivacyNotice() {
    const overlay = document.getElementById('privacyOverlay');
    if (overlay) {
        overlay.classList.remove('active');
        // 保存已查看状态
        localStorage.setItem('privacy_viewed', 'true');
    }
}

// 全局按钮点击震动
document.addEventListener('click', (e) => {
    const target = e.target;
    // 检查是否点击了按钮或可点击元素
    if (target.tagName === 'BUTTON' || 
        target.classList.contains('tab-item') ||
        target.classList.contains('category-btn') ||
        target.classList.contains('calc-btn') ||
        target.classList.contains('type-btn') ||
        target.classList.contains('setting-item') ||
        target.classList.contains('time-tab') ||
        target.classList.contains('type-option') ||
        target.closest('.tab-item') ||
        target.closest('.category-btn') ||
        target.closest('.calc-btn') ||
        target.closest('.type-btn') ||
        target.closest('.setting-item') ||
        target.closest('.time-tab') ||
        target.closest('.type-option')) {
        triggerVibration();
    }
}, true);

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);
