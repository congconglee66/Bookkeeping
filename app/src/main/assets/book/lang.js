// 多语言配置文件
const languages = {
    // 简体中文
    'zh-CN': {
        name: '简体中文',
        currency: '¥',
        
        // 底部导航
        tabbar: {
            detail: '明细',
            chart: '图表',
            add: '记账',
            budget: '预算',
            me: '我的'
        },
        
        // 明细页面
        detail: {
            title: '明细',
            income: '收入',
            expense: '支出',
            balance: '盈余',
            noRecord: '该月暂无记账记录',
            deleteSuccess: '删除成功',
            noNote: '无备注'
        },
        
        // 记账页面
        add: {
            title: '记一笔',
            typeExpense: '支出',
            typeIncome: '收入',
            selectCategory: '选择分类',
            addCategory: '添加',
            note: '添加备注（可选）',
            date: '日期',
            save: '保存',
            complete: '完成',
            equal: '=',
            delete: '删除',
            calculate: '计算',
            inputAmount: '请输入金额',
            selectCategoryFirst: '请选择分类',
            selectDate: '请选择日期',
            addSuccess: '记账成功'
        },
        
        // 图表页面
        chart: {
            title: '图表',
            expense: '支出',
            income: '收入',
            week: '周',
            month: '月',
            year: '年',
            total: '总计',
            average: '平均',
            expenseRanking: '支出排行榜',
            incomeRanking: '收入排行榜',
            noData: '暂无数据'
        },
        
        // 预算页面
        budget: {
            title: '预算',
            setBudgetAmount: '已设置预算',
            expense: '支出',
            balance: '剩余',
            monthBudget: '月总预算',
            monthBudgetFormat: '{month}月总预算',
            remaining: '剩余预算',
            totalBudget: '本月预算',
            spent: '本月支出',
            setBudget: '设置预算',
            budgetAmountLabel: '月度预算',
            enterAmount: '请输入预算金额',
            budgetSet: '预算设置成功',
            noBudget: '未设置预算',
            fixedExpense: '月固定支出',
            addFixedExpense: '添加',
            editFixedExpense: '编辑固定支出',
            noFixedExpense: '暂无固定支出，点击右上角添加',
            expenseName: '支出名称',
            monthlyAmount: '每月金额',
            expenseNamePlaceholder: '如：房租、水电费',
            enterName: '请输入支出名称',
            enterValidAmount: '请输入有效金额',
            confirmDelete: '确定要删除这条固定支出吗？',
            deleteSuccess: '删除成功',
            fixedExpenseAdded: '固定支出已保存'
        },
        
        // 我的页面
        me: {
            title: '我的',
            switchLang: '切换语言',
            notification: '定时通知(每日提醒记账时间)',
            notificationTime: '未设置',
            notificationLabel: '通知',
            notificationMessage: '记账时间到了，赶快记一笔吧',
            vibration: '震动开关',
            inviteFriend: '邀请好友',
            rateApp: '给个好评',
            exportData: '导出数据',
            selectLang: '选择语言',
            comingSoon: '敬请期待',
            thanks: '感谢支持！',
            exportSuccess: '数据导出成功',
            noData: '暂无数据可导出',
            notificationSet: '通知设置成功',
            notSupport:"暂不支持"
        },
        
        timePicker: {
            title: '选择时间',
            cancel: '取消',
            confirm: '确定'
        },
        
        // 分类 - 支出
        categoryExpense: {
            food: '餐饮',
            transport: '交通',
            shopping: '购物',
            entertainment: '娱乐',
            healthcare: '医疗',
            education: '教育',
            housing: '住房',
            utilities: '水电',
            communication: '通讯',
            clothing: '服饰',
            beauty: '美容',
            other: '其他'
        },
        
        // 分类 - 收入
        categoryIncome: {
            salary: '工资',
            bonus: '奖金',
            investment: '投资',
            freelance: '兼职',
            gift: '礼金',
            other: '其他'
        },
        
        // 添加分类弹窗
        addCategoryModal: {
            title: '添加分类',
            nameLabel: '分类名称',
            namePlaceholder: '请输入分类名称',
            iconLabel: '选择图标',
            confirm: '确定添加',
            close: '关闭',
            nameRequired: '请输入分类名称',
            addSuccess: '分类添加成功'
        },
        
        // 月份选择器
        monthPicker: {
            title: '选择月份',
            cancel: '取消',
            confirm: '确定',
            year: '年',
            month: '月'
        },
        
        // 日期选择器
        datePicker: {
            title: '选择日期',
            cancel: '取消',
            confirm: '确定',
            year: '年',
            month: '月',
            day: '日'
        },
        
        // 通用
        common: {
            confirm: '确定',
            cancel: '取消',
            delete: '删除',
            save: '保存',
            close: '关闭',
            noData: '暂无数据',
            error: '计算错误'
        },
        
        guide: {
            skip: '跳过',
            next: '下一步',
            complete: '我知道了',
            welcome: '欢迎使用记账工具！',
            addRecord: '点击下方高亮的"+"按钮，开始你的第一笔记账。',
            selectCategory: '选择分类',
            selectCategoryDesc: '点击"餐饮"分类按钮。',
            saveRecord: '保存记录',
            saveRecordDesc: '系统已为你输入了40元，点击下方高亮的"完成"按钮保存这笔记录。',
            manageRecord: '管理记录',
            manageRecordDesc: '很好！现在向左滑动这条记录，就可以删除它了。试试看！'
        },
        
        // 隐私声明
        privacy: {
            title: '隐私与安全',
            message: '我们认为个人的财务信息是非常隐私的数据，我们十分注重用户的信息安全。因此，本应用程序不会使用网络，不会将您的数据保存到我们的服务器，也不会进行任何形式的转发。您的所有记账数据都只会保存在您的设备中，完全由您自己掌控。\n\n正因为如此，我们无法做到多设备之间的信息同步。如果此软件设计理念与您预期功能相符，您可以继续使用此版本。',
            confirm: '我知道了'
        }
    },
    
    // English
    'en-US': {
        name: 'English',
        currency: '$',
        
        tabbar: {
            detail: 'Details',
            chart: 'Charts',
            add: 'Add',
            budget: 'Budget',
            me: 'Me'
        },
        
        detail: {
            title: 'Details',
            income: 'Income',
            expense: 'Expense',
            balance: 'Balance',
            noRecord: 'No records for this month',
            deleteSuccess: 'Deleted successfully',
            noNote: 'No note'
        },
        
        add: {
            title: 'Add Record',
            typeExpense: 'Expense',
            typeIncome: 'Income',
            selectCategory: 'Select Category',
            addCategory: 'Add',
            note: 'Add note (optional)',
            date: 'Date',
            save: 'Save',
            complete: 'Done',
            equal: '=',
            delete: 'Del',
            calculate: 'Calculate',
            inputAmount: 'Please enter amount',
            selectCategoryFirst: 'Please select category',
            selectDate: 'Please select date',
            addSuccess: 'Added successfully'
        },
        
        chart: {
            title: 'Charts',
            expense: 'Expense',
            income: 'Income',
            week: 'Week',
            month: 'Month',
            year: 'Year',
            total: 'Total',
            average: 'Average',
            expenseRanking: 'Expense Ranking',
            incomeRanking: 'Income Ranking',
            noData: 'No data'
        },
        
        budget: {
            title: 'Budget',
            setBudgetAmount: 'Budget Set',
            expense: 'Expense',
            balance: 'Remaining',
            monthBudget: 'Monthly Budget',
            monthBudgetFormat: '{month} Monthly Budget',
            remaining: 'Remaining',
            totalBudget: 'Budget',
            spent: 'Spent',
            setBudget: 'Set Budget',
            budgetAmountLabel: 'Monthly Budget Amount',
            enterAmount: 'Enter budget amount',
            budgetSet: 'Budget set successfully',
            noBudget: 'No budget set',
            fixedExpense: 'Monthly Fixed Expenses',
            addFixedExpense: 'Add',
            editFixedExpense: 'Edit Fixed Expense',
            noFixedExpense: 'No fixed expenses yet, tap + to add',
            expenseName: 'Expense Name',
            monthlyAmount: 'Monthly Amount',
            expenseNamePlaceholder: 'e.g., Rent, Utilities',
            enterName: 'Please enter expense name',
            enterValidAmount: 'Please enter valid amount',
            confirmDelete: 'Delete this fixed expense?',
            deleteSuccess: 'Deleted successfully',
            fixedExpenseAdded: 'Fixed expense saved'
        },
        
        me: {
            title: 'Me',
            switchLang: 'Language',
            notification: 'Daily Reminder (Bookkeeping Time)',
            notificationTime: 'Not Set',
            notificationLabel: 'Notification',
            notificationMessage: 'Time to record! Make an entry now',
            vibration: 'Vibration',
            inviteFriend: 'Invite Friends',
            rateApp: 'Rate App',
            exportData: 'Export Data',
            selectLang: 'Select Language',
            comingSoon: 'Coming soon',
            thanks: 'Thank you!',
            exportSuccess: 'Data exported successfully',
            noData: 'No data to export',
            notificationSet: 'Notification set successfully',
            notSupport:"Not supported"
        },
        
        timePicker: {
            title: 'Select Time',
            cancel: 'Cancel',
            confirm: 'Confirm'
        },
        
        categoryExpense: {
            food: 'Food',
            transport: 'Transport',
            shopping: 'Shopping',
            entertainment: 'Entertainment',
            healthcare: 'Healthcare',
            education: 'Education',
            housing: 'Housing',
            utilities: 'Utilities',
            communication: 'Communication',
            clothing: 'Clothing',
            beauty: 'Beauty',
            other: 'Other'
        },
        
        categoryIncome: {
            salary: 'Salary',
            bonus: 'Bonus',
            investment: 'Investment',
            freelance: 'Freelance',
            gift: 'Gift',
            other: 'Other'
        },
        
        addCategoryModal: {
            title: 'Add Category',
            nameLabel: 'Category Name',
            namePlaceholder: 'Enter category name',
            iconLabel: 'Select Icon',
            confirm: 'Confirm',
            close: 'Close',
            nameRequired: 'Please enter category name',
            addSuccess: 'Category added successfully'
        },
        
        monthPicker: {
            title: 'Select Month',
            cancel: 'Cancel',
            confirm: 'Confirm',
            year: 'Year',
            month: 'Month'
        },
        
        datePicker: {
            title: 'Select Date',
            cancel: 'Cancel',
            confirm: 'Confirm',
            year: 'Year',
            month: 'Month',
            day: 'Day'
        },
        
        common: {
            confirm: 'Confirm',
            cancel: 'Cancel',
            delete: 'Delete',
            save: 'Save',
            close: 'Close',
            noData: 'No data',
            error: 'Calculation error'
        },
        
        guide: {
            skip: 'Skip',
            next: 'Next',
            complete: 'Got it',
            welcome: 'Welcome!',
            addRecord: 'Tap the highlighted "+" button below to start your first record.',
            selectCategory: 'Select Category',
            selectCategoryDesc: 'Tap the "Food" category button.',
            saveRecord: 'Save Record',
            saveRecordDesc: 'We\'ve entered $40 for you. Tap the highlighted "Done" button to save this record.',
            manageRecord: 'Manage Records',
            manageRecordDesc: 'Great! Now swipe left on this record to delete it. Try it!'
        },
        
        // Privacy Notice
        privacy: {
            title: 'Privacy & Security',
            message: 'We believe that personal financial information is highly private data, and we take your information security very seriously. Therefore, this application does not use the network, does not save your data to our servers, and does not forward it in any form. All your bookkeeping data is stored only on your device and is completely under your control.\n\nFor this reason, we cannot synchronize information between multiple devices. If this software design concept matches your expected functionality, you can continue to use this version.',
            confirm: 'Got it'
        }
    },
    
    // 繁體中文
    'zh-TW': {
        name: '繁體中文',
        currency: 'NT$',
        
        tabbar: {
            detail: '明細',
            chart: '圖表',
            add: '記賬',
            budget: '預算',
            me: '我的'
        },
        
        detail: {
            title: '明細',
            income: '收入',
            expense: '支出',
            balance: '盈餘',
            noRecord: '該月暫無記賬記錄',
            deleteSuccess: '刪除成功',
            noNote: '無備註'
        },
        
        add: {
            title: '記一筆',
            typeExpense: '支出',
            typeIncome: '收入',
            selectCategory: '選擇分類',
            addCategory: '添加',
            note: '添加備註（可選）',
            date: '日期',
            save: '保存',
            complete: '完成',
            equal: '=',
            delete: '刪除',
            calculate: '計算',
            inputAmount: '請輸入金額',
            selectCategoryFirst: '請選擇分類',
            selectDate: '請選擇日期',
            addSuccess: '記賬成功'
        },
        
        chart: {
            title: '圖表',
            expense: '支出',
            income: '收入',
            week: '周',
            month: '月',
            year: '年',
            total: '總計',
            average: '平均',
            expenseRanking: '支出排行榜',
            incomeRanking: '收入排行榜',
            noData: '暫無數據'
        },
        
        budget: {
            title: '預算',
            setBudgetAmount: '已設置預算',
            expense: '支出',
            balance: '剩餘',
            monthBudget: '月總預算',
            monthBudgetFormat: '{month}月總預算',
            remaining: '剩餘預算',
            totalBudget: '本月預算',
            spent: '本月支出',
            setBudget: '設置預算',
            budgetAmountLabel: '月度預算',
            enterAmount: '請輸入預算金額',
            budgetSet: '預算設置成功',
            noBudget: '未設置預算',
            fixedExpense: '月固定支出',
            addFixedExpense: '添加',
            editFixedExpense: '編輯固定支出',
            noFixedExpense: '暫無固定支出，點擊右上角添加',
            expenseName: '支出名稱',
            monthlyAmount: '每月金額',
            expenseNamePlaceholder: '如：房租、水電費',
            enterName: '請輸入支出名稱',
            enterValidAmount: '請輸入有效金額',
            confirmDelete: '確定要刪除這條固定支出嗎？',
            deleteSuccess: '刪除成功',
            fixedExpenseAdded: '固定支出已保存'
        },
        
        me: {
            title: '我的',
            switchLang: '切換語言',
            notification: '定時通知(每日提醒記賬時間)',
            notificationTime: '未設置',
            notificationLabel: '通知',
            notificationMessage: '記賬時間到了，趕快記一筆吧',
            vibration: '震動開關',
            inviteFriend: '邀請好友',
            rateApp: '給個好評',
            exportData: '導出數據',
            selectLang: '選擇語言',
            comingSoon: '敬請期待',
            thanks: '感謝支持！',
            exportSuccess: '數據導出成功',
            noData: '暫無數據可導出',
            notificationSet: '通知設置成功',
            notSupport:"不支援"
        },
        
        timePicker: {
            title: '選擇時間',
            cancel: '取消',
            confirm: '確定'
        },
        
        categoryExpense: {
            food: '餐飲',
            transport: '交通',
            shopping: '購物',
            entertainment: '娛樂',
            healthcare: '醫療',
            education: '教育',
            housing: '住房',
            utilities: '水電',
            communication: '通訊',
            clothing: '服飾',
            beauty: '美容',
            other: '其他'
        },
        
        categoryIncome: {
            salary: '工資',
            bonus: '獎金',
            investment: '投資',
            freelance: '兼職',
            gift: '禮金',
            other: '其他'
        },
        
        addCategoryModal: {
            title: '添加分類',
            nameLabel: '分類名稱',
            namePlaceholder: '請輸入分類名稱',
            iconLabel: '選擇圖標',
            confirm: '確定添加',
            close: '關閉',
            nameRequired: '請輸入分類名稱',
            addSuccess: '分類添加成功'
        },
        
        monthPicker: {
            title: '選擇月份',
            cancel: '取消',
            confirm: '確定',
            year: '年',
            month: '月'
        },
        
        datePicker: {
            title: '選擇日期',
            cancel: '取消',
            confirm: '確定',
            year: '年',
            month: '月',
            day: '日'
        },
        
        common: {
            confirm: '確定',
            cancel: '取消',
            delete: '刪除',
            save: '保存',
            close: '關閉',
            noData: '暫無數據',
            error: '計算錯誤'
        },
        
        guide: {
            skip: '跳過',
            next: '下一步',
            complete: '我知道了',
            welcome: '歡迎使用記賬工具！',
            addRecord: '點擊下方高亮的"+"按鈕，開始你的第一筆記賬。',
            selectCategory: '選擇分類',
            selectCategoryDesc: '點擊"餐飲"分類按鈕。',
            saveRecord: '保存記錄',
            saveRecordDesc: '系統已為你輸入了40元，點擊下方高亮的"完成"按鈕保存這筆記錄。',
            manageRecord: '管理記錄',
            manageRecordDesc: '很好！現在向左滑動這條記錄，就可以刪除它了。試試看！'
        },
        
        // 隱私聲明
        privacy: {
            title: '隱私與安全',
            message: '我們認為個人的財務信息是非常隱私的數據，我們十分注重用戶的信息安全。因此，本應用程序不會使用網絡，不會將您的數據保存到我們的服務器，也不會進行任何形式的轉發。您的所有記賬數據都只會保存在您的設備中，完全由您自己掌控。\n\n正因為如此，我們無法做到多設備之間的信息同步。如果此軟體設計理念與您預期功能相符，您可以繼續使用此版本。',
            confirm: '我知道了'
        }
    },
    
    // Русский
    'ru-RU': {
        name: 'Русский',
        currency: '₽',
        currencyPosition: 'after',
        
        tabbar: {
            detail: 'Детали',
            chart: 'Графики',
            add: 'Добавить',
            budget: 'Бюджет',
            me: 'Я'
        },
        
        detail: {
            title: 'Детали',
            income: 'Доход',
            expense: 'Расход',
            balance: 'Остаток',
            noRecord: 'Нет записей за этот месяц',
            deleteSuccess: 'Успешно удалено',
            noNote: 'Нет заметки'
        },
        
        add: {
            title: 'Добавить запись',
            typeExpense: 'Расход',
            typeIncome: 'Доход',
            selectCategory: 'Выбрать категорию',
            addCategory: 'Добавить',
            note: 'Добавить заметку (необязательно)',
            date: 'Дата',
            save: 'Сохранить',
            complete: 'Готово',
            equal: '=',
            delete: 'Удалить',
            calculate: 'Вычислить',
            inputAmount: 'Введите сумму',
            selectCategoryFirst: 'Выберите категорию',
            selectDate: 'Выберите дату',
            addSuccess: 'Успешно добавлено'
        },
        
        chart: {
            title: 'Графики',
            expense: 'Расход',
            income: 'Доход',
            week: 'Неделя',
            month: 'Месяц',
            year: 'Год',
            total: 'Всего',
            average: 'Среднее',
            expenseRanking: 'Рейтинг расходов',
            incomeRanking: 'Рейтинг доходов',
            noData: 'Нет данных'
        },
        
        budget: {
            title: 'Бюджет',
            setBudgetAmount: 'Установлен бюджет',
            expense: 'Расход',
            balance: 'Остаток',
            monthBudget: 'Месячный бюджет',
            monthBudgetFormat: 'Бюджет на {month} месяц',
            remaining: 'Остаток',
            totalBudget: 'Бюджет',
            spent: 'Потрачено',
            setBudget: 'Установить бюджет',
            budgetAmountLabel: 'Месячный бюджет',
            enterAmount: 'Введите сумму бюджета',
            budgetSet: 'Бюджет установлен',
            noBudget: 'Бюджет не установлен',
            fixedExpense: 'Ежемесячные фикс. расходы',
            addFixedExpense: 'Добавить',
            editFixedExpense: 'Редактировать расход',
            noFixedExpense: 'Нет фиксированных расходов, нажмите + чтобы добавить',
            expenseName: 'Название расхода',
            monthlyAmount: 'Сумма в месяц',
            expenseNamePlaceholder: 'Например: аренда, коммунальные услуги',
            enterName: 'Введите название расхода',
            enterValidAmount: 'Введите корректную сумму',
            confirmDelete: 'Удалить этот фиксированный расход?',
            deleteSuccess: 'Успешно удалено',
            fixedExpenseAdded: 'Фиксированный расход сохранён'
        },
        
        me: {
            title: 'Я',
            switchLang: 'Язык',
            notification: 'Ежедневное напоминание (Время учета)',
            notificationTime: 'Не установлено',
            notificationLabel: 'Уведомление',
            notificationMessage: 'Время записи! Сделайте запись',
            vibration: 'Вибрация',
            inviteFriend: 'Пригласить друзей',
            rateApp: 'Оценить приложение',
            exportData: 'Экспорт данных',
            selectLang: 'Выбрать язык',
            comingSoon: 'Скоро',
            thanks: 'Спасибо!',
            exportSuccess: 'Данные экспортированы',
            noData: 'Нет данных для экспорта',
            notificationSet: 'Уведомление установлено',
            notSupport:"Не поддерживается"
        },
        
        timePicker: {
            title: 'Выбрать время',
            cancel: 'Отмена',
            confirm: 'Подтвердить'
        },
        
        categoryExpense: {
            food: 'Еда',
            transport: 'Транспорт',
            shopping: 'Покупки',
            entertainment: 'Развлечения',
            healthcare: 'Здоровье',
            education: 'Образование',
            housing: 'Жилье',
            utilities: 'Коммунальные услуги',
            communication: 'Связь',
            clothing: 'Одежда',
            beauty: 'Красота',
            other: 'Прочее'
        },
        
        categoryIncome: {
            salary: 'Зарплата',
            bonus: 'Бонус',
            investment: 'Инвестиции',
            freelance: 'Фриланс',
            gift: 'Подарок',
            other: 'Прочее'
        },
        
        addCategoryModal: {
            title: 'Добавить категорию',
            nameLabel: 'Название категории',
            namePlaceholder: 'Введите название',
            iconLabel: 'Выбрать значок',
            confirm: 'Подтвердить',
            close: 'Закрыть',
            nameRequired: 'Введите название категории',
            addSuccess: 'Категория добавлена'
        },
        
        monthPicker: {
            title: 'Выбрать месяц',
            cancel: 'Отмена',
            confirm: 'Подтвердить',
            year: '',
            month: ''
        },
        
        datePicker: {
            title: 'Выбрать дату',
            cancel: 'Отмена',
            confirm: 'Подтвердить',
            year: '',
            month: '',
            day: ''
        },
        
        common: {
            confirm: 'Подтвердить',
            cancel: 'Отмена',
            delete: 'Удалить',
            save: 'Сохранить',
            close: 'Закрыть',
            noData: 'Нет данных',
            error: 'Ошибка вычисления'
        },
        
        guide: {
            skip: 'Пропустить',
            next: 'Далее',
            complete: 'Понятно',
            welcome: 'Добро пожаловать!',
            addRecord: 'Нажмите выделенную кнопку "+" ниже, чтобы начать свою первую запись.',
            selectCategory: 'Выбрать категорию',
            selectCategoryDesc: 'Нажмите кнопку категории "Еда".',
            saveRecord: 'Сохранить запись',
            saveRecordDesc: 'Мы ввели для вас 40 рублей. Нажмите выделенную кнопку "Готово", чтобы сохранить запись.',
            manageRecord: 'Управление записями',
            manageRecordDesc: 'Отлично! Теперь проведите влево по этой записи, чтобы удалить её. Попробуйте!'
        },
        
        // Конфиденциальность
        privacy: {
            title: 'Конфиденциальность и безопасность',
            message: 'Мы считаем, что личная финансовая информация является очень конфиденциальными данными, и мы очень серьезно относимся к безопасности вашей информации. Поэтому это приложение не использует сеть, не сохраняет ваши данные на наших серверах и не пересылает их в какой-либо форме. Все ваши данные о бухгалтерии хранятся только на вашем устройстве и полностью находятся под вашим контролем.\n\nПо этой причине мы не можем синхронизировать информацию между несколькими устройствами. Если концепция этого приложения соответствует вашим ожиданиям, вы можете продолжать использовать эту версию.',
            confirm: 'Понятно'
        }
    },
    
    // 日本語
    'ja-JP': {
        name: '日本語',
        currency: '¥',
        
        tabbar: {
            detail: '明細',
            chart: 'チャート',
            add: '追加',
            budget: '予算',
            me: 'マイ'
        },
        
        detail: {
            title: '明細',
            income: '収入',
            expense: '支出',
            balance: '残高',
            noRecord: 'この月の記録はありません',
            deleteSuccess: '削除しました',
            noNote: 'メモなし'
        },
        
        add: {
            title: '記録を追加',
            typeExpense: '支出',
            typeIncome: '収入',
            selectCategory: 'カテゴリー選択',
            addCategory: '追加',
            note: 'メモ（任意）',
            date: '日付',
            save: '保存',
            complete: '完了',
            equal: '=',
            delete: '削除',
            calculate: '計算',
            inputAmount: '金額を入力してください',
            selectCategoryFirst: 'カテゴリーを選択してください',
            selectDate: '日付を選択してください',
            addSuccess: '記録しました'
        },
        
        chart: {
            title: 'チャート',
            expense: '支出',
            income: '収入',
            week: '週',
            month: '月',
            year: '年',
            total: '合計',
            average: '平均',
            expenseRanking: '支出ランキング',
            incomeRanking: '収入ランキング',
            noData: 'データなし'
        },
        
        budget: {
            title: '予算',
            setBudgetAmount: '設定済み予算',
            expense: '支出',
            balance: '残り',
            monthBudget: '月間予算',
            monthBudgetFormat: '{month}月予算',
            remaining: '残り予算',
            totalBudget: '今月の予算',
            spent: '今月の支出',
            setBudget: '予算設定',
            budgetAmountLabel: '月間予算額',
            enterAmount: '予算額を入力',
            budgetSet: '予算を設定しました',
            noBudget: '予算未設定',
            fixedExpense: '月間固定支出',
            addFixedExpense: '追加',
            editFixedExpense: '固定支出を編集',
            noFixedExpense: '固定支出がありません。右上の+をタップして追加',
            expenseName: '支出名',
            monthlyAmount: '月額',
            expenseNamePlaceholder: '例：家賃、光熱費',
            enterName: '支出名を入力してください',
            enterValidAmount: '有効な金額を入力してください',
            confirmDelete: 'この固定支出を削除しますか？',
            deleteSuccess: '削除しました',
            fixedExpenseAdded: '固定支出を保存しました'
        },
        
        me: {
            title: 'マイページ',
            switchLang: '言語切替',
            notification: '毎日のリマインダー(記帳時間)',
            notificationTime: '未設定',
            notificationLabel: '通知',
            notificationMessage: '記帳の時間です！記録しましょう',
            vibration: '振動',
            inviteFriend: '友達を招待',
            rateApp: '評価する',
            exportData: 'データ出力',
            selectLang: '言語を選択',
            comingSoon: '近日公開',
            thanks: 'ありがとう！',
            exportSuccess: 'データを出力しました',
            noData: '出力データがありません',
            notificationSet: '通知を設定しました',
            notSupport:"サポートされていません"
        },
        
        timePicker: {
            title: '時刻を選択',
            cancel: 'キャンセル',
            confirm: '確定'
        },
        
        categoryExpense: {
            food: '食費',
            transport: '交通',
            shopping: '買い物',
            entertainment: '娯楽',
            healthcare: '医療',
            education: '教育',
            housing: '住居',
            utilities: '光熱費',
            communication: '通信',
            clothing: '衣類',
            beauty: '美容',
            other: 'その他'
        },
        
        categoryIncome: {
            salary: '給料',
            bonus: 'ボーナス',
            investment: '投資',
            freelance: '副業',
            gift: 'ギフト',
            other: 'その他'
        },
        
        addCategoryModal: {
            title: 'カテゴリー追加',
            nameLabel: 'カテゴリー名',
            namePlaceholder: 'カテゴリー名を入力',
            iconLabel: 'アイコン選択',
            confirm: '追加',
            close: '閉じる',
            nameRequired: 'カテゴリー名を入力してください',
            addSuccess: 'カテゴリーを追加しました'
        },
        
        monthPicker: {
            title: '月を選択',
            cancel: 'キャンセル',
            confirm: '確定',
            year: '年',
            month: '月'
        },
        
        datePicker: {
            title: '日付を選択',
            cancel: 'キャンセル',
            confirm: '確定',
            year: '年',
            month: '月',
            day: '日'
        },
        
        common: {
            confirm: '確定',
            cancel: 'キャンセル',
            delete: '削除',
            save: '保存',
            close: '閉じる',
            noData: 'データなし',
            error: '計算エラー'
        },
        
        guide: {
            skip: 'スキップ',
            next: '次へ',
            complete: '分かりました',
            welcome: 'ようこそ！',
            addRecord: '下のハイライトされた"+"ボタンをタップして、最初の記録を始めましょう。',
            selectCategory: 'カテゴリーを選択',
            selectCategoryDesc: '「食費」カテゴリーボタンをタップ。',
            saveRecord: '記録を保存',
            saveRecordDesc: '40円を入力しました。ハイライトされた「完了」ボタンをタップして記録を保存します。',
            manageRecord: '記録の管理',
            manageRecordDesc: '素晴らしい！この記録を左にスワイプして削除してみてください。やってみましょう！'
        },
        
        // プライバシー
        privacy: {
            title: 'プライバシーとセキュリティ',
            message: '個人の財務情報は非常にプライベートなデータであり、私たちはお客様の情報セキュリティを非常に重視しています。したがって、このアプリケーションはネットワークを使用せず、お客様のデータを当社のサーバーに保存したり、いかなる形式でも転送したりしません。すべての帳簿データはお客様のデバイスにのみ保存され、完全にお客様の管理下にあります。\n\nこのため、複数のデバイス間でデータを同期することはできません。このソフトウェアの設計理念がご期待の機能と一致する場合は、このバージョンを引き続きご利用いただけます。',
            confirm: '分かりました'
        }
    }
};

// 语言管理类
class I18n {
    constructor() {
        this.currentLang = localStorage.getItem('app_language') || 'ru-RU';
        this.translations = languages;
    }
    
    // 获取翻译文本
    t(key) {
        const keys = key.split('.');
        let value = this.translations[this.currentLang];
        
        for (const k of keys) {
            if (value && value[k]) {
                value = value[k];
            } else {
                console.warn(`Translation not found for key: ${key}`);
                return key;
            }
        }
        
        return value;
    }
    
    // 切换语言
    setLanguage(lang) {
        if (this.translations[lang]) {
            this.currentLang = lang;
            localStorage.setItem('app_language', lang);
            return true;
        }
        return false;
    }
    
    // 获取当前语言
    getCurrentLanguage() {
        return this.currentLang;
    }
    
    // 获取所有可用语言
    getAvailableLanguages() {
        return Object.keys(this.translations).map(key => ({
            code: key,
            name: this.translations[key].name
        }));
    }
}

// 创建全局实例
const i18n = new I18n();

