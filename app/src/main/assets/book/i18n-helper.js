// 多语言辅助函数
// 使用说明：在需要切换语言的地方调用这些函数

/**
 * 切换语言
 * @param {string} langCode - 语言代码: 'zh-CN', 'en-US', 'zh-TW', 'ja-JP'
 */
function switchLanguage(langCode) {
    if (i18n.setLanguage(langCode)) {
        // 刷新页面以应用新语言
        location.reload();
    } else {
        console.error('Language not supported:', langCode);
    }
}

/**
 * 获取当前语言
 */
function getCurrentLanguage() {
    return i18n.getCurrentLanguage();
}

/**
 * 获取所有可用语言
 * 返回格式: [{ code: 'zh-CN', name: '简体中文' }, ...]
 */
function getAvailableLanguages() {
    return i18n.getAvailableLanguages();
}

/**
 * 获取翻译文本
 * @param {string} key - 翻译键，如 'detail.income'
 */
function t(key) {
    return i18n.t(key);
}

/**
 * 获取当前语言的货币符号
 */
function getCurrency() {
    const currentLang = i18n.currentLang;
    return i18n.translations[currentLang]?.currency || '¥';
}

/**
 * 获取当前语言的货币符号位置
 * @returns {string} 'before' | 'after'
 */
function getCurrencyPosition() {
    const currentLang = i18n.currentLang;
    return i18n.translations[currentLang]?.currencyPosition || 'before';
}

/**
 * 格式化金额（带货币符号）
 * @param {number} amount - 金额
 * @returns {string} 格式化后的金额字符串
 */
function formatMoney(amount) {
    const currency = getCurrency();
    const position = getCurrencyPosition();
    const amountStr = amount.toFixed(2);
    
    if (position === 'after') {
        // 货币符号在后面（如俄语：100.00₽）
        return `${amountStr}${currency}`;
    } else {
        // 货币符号在前面（如中文：¥100.00）
        return `${currency}${amountStr}`;
    }
}

/**
 * 格式化带符号的金额（用于收入/支出）
 * @param {number} amount - 金额
 * @param {string} sign - 符号（'+' 或 '-'）
 * @returns {string} 格式化后的金额字符串
 */
function formatMoneyWithSign(amount, sign) {
    const currency = getCurrency();
    const position = getCurrencyPosition();
    const amountStr = amount.toFixed(2);
    
    if (position === 'after') {
        // 货币符号在后面（如俄语：+100.00₽ 或 -100.00₽）
        return `${sign}${amountStr}${currency}`;
    } else {
        // 货币符号在前面（如中文：+¥100.00 或 -¥100.00）
        return `${sign}${currency}${amountStr}`;
    }
}

// ========== 使用示例 ========== 

/**
 * 示例1: 直接切换到英文
 */
function switchToEnglish() {
    switchLanguage('en-US');
}

/**
 * 示例2: 直接切换到日文
 */
function switchToJapanese() {
    switchLanguage('ja-JP');
}

/**
 * 示例3: 直接切换到繁体中文
 */
function switchToTraditionalChinese() {
    switchLanguage('zh-TW');
}

/**
 * 示例4: 切换到简体中文
 */
function switchToSimplifiedChinese() {
    switchLanguage('zh-CN');
}

/**
 * 示例5: 切换到俄语
 */
function switchToRussian() {
    switchLanguage('ru-RU');
}

/**
 * 示例5: 创建语言选择下拉菜单
 * 可以将此函数添加到你的页面中
 */
function createLanguageSelector() {
    const languages = getAvailableLanguages();
    const currentLang = getCurrentLanguage();
    
    let html = '<select id="languageSelector" onchange="switchLanguage(this.value)">';
    languages.forEach(lang => {
        const selected = lang.code === currentLang ? 'selected' : '';
        html += `<option value="${lang.code}" ${selected}>${lang.name}</option>`;
    });
    html += '</select>';
    
    return html;
}

/**
 * 示例6: 在控制台查看当前语言的所有翻译
 */
function showCurrentTranslations() {
    console.log('Current Language:', getCurrentLanguage());
    console.log('All Translations:', i18n.translations[getCurrentLanguage()]);
}

// ========== 快速切换函数（可在浏览器控制台直接调用） ========== 
window.switchToEnglish = switchToEnglish;
window.switchToJapanese = switchToJapanese;
window.switchToTraditionalChinese = switchToTraditionalChinese;
window.switchToSimplifiedChinese = switchToSimplifiedChinese;
window.switchToRussian = switchToRussian;
window.switchLanguage = switchLanguage;
window.getCurrentLanguage = getCurrentLanguage;
window.getAvailableLanguages = getAvailableLanguages;
window.t = t;
window.getCurrency = getCurrency;
window.getCurrencyPosition = getCurrencyPosition;
window.formatMoney = formatMoney;
window.formatMoneyWithSign = formatMoneyWithSign;

/**
 * 测试多语言是否工作
 */
function testI18n() {
    console.log('\n=== 多语言测试 ===');
    console.log('当前语言:', getCurrentLanguage());
    console.log('可用语言:', getAvailableLanguages());
    console.log('\n示例翻译:');
    console.log('  明细/Детали:', t('tabbar.detail'));
    console.log('  收入/Доход:', t('detail.income'));
    console.log('  支出/Расход:', t('detail.expense'));
    console.log('  记账成功:', t('add.addSuccess'));
    console.log('\n切换测试:');
    console.log('  切换到俄语: switchToRussian()');
    console.log('  切换到英文: switchToEnglish()');
    console.log('  切换到中文: switchToSimplifiedChinese()');
    console.log('=================\n');
}

// 自动运行测试
window.testI18n = testI18n;

// 打印使用提示
console.log('%c多语言模块已加载！', 'color: #FFD700; font-size: 16px; font-weight: bold;');
console.log('%c当前语言: ' + getCurrentLanguage(), 'color: #666; font-size: 14px;');
console.log('%c输入 testI18n() 查看详细信息', 'color: #1890ff; font-size: 14px;');
console.log('\n%c快速切换命令：', 'color: #666; font-size: 14px;');
console.log('  switchToRussian()            - 切换到俄语 (默认)');
console.log('  switchToEnglish()            - 切换到英文');
console.log('  switchToSimplifiedChinese()  - 切换到简体中文');
console.log('  switchToTraditionalChinese() - 切换到繁体中文');
console.log('  switchToJapanese()           - 切换到日文');

// 自动显示测试信息
testI18n();

