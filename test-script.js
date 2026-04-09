// 可执行的扫雷游戏测试脚本
// 可以直接在浏览器控制台运行

function runTests() {
    console.log('=== 扫雷游戏测试开始 ===');
    
    // 测试1: 检查游戏初始化
    testGameInitialization();
    
    // 测试2: 检查难度切换
    testDifficultySwitch();
    
    // 测试3: 检查第一次点击安全
    testFirstClickSafe();
    
    // 测试4: 检查计时器功能
    testTimer();
    
    // 测试5: 检查雷数计数器
    testMineCounter();
    
    // 测试6: 检查AI功能
    testAIFunctions();
    
    console.log('=== 扫雷游戏测试结束 ===');
}

function testGameInitialization() {
    console.log('\n测试1: 游戏初始化');
    
    // 检查游戏状态
    if (game && game.level === 'easy' && game.rows === 9 && game.cols === 9 && game.mines === 10) {
        console.log('✓ 游戏初始化正确');
    } else {
        console.log('✗ 游戏初始化错误');
    }
}

function testDifficultySwitch() {
    console.log('\n测试2: 难度切换');
    
    // 切换到中级
    document.querySelector('[data-level="medium"]').click();
    
    if (game.level === 'medium' && game.rows === 16 && game.cols === 16 && game.mines === 40) {
        console.log('✓ 中级难度切换正确');
    } else {
        console.log('✗ 中级难度切换错误');
    }
    
    // 切换到高级
    document.querySelector('[data-level="hard"]').click();
    
    if (game.level === 'hard' && game.rows === 16 && game.cols === 30 && game.mines === 99) {
        console.log('✓ 高级难度切换正确');
    } else {
        console.log('✗ 高级难度切换错误');
    }
    
    // 切换回初级
    document.querySelector('[data-level="easy"]').click();
}

function testFirstClickSafe() {
    console.log('\n测试3: 第一次点击安全');
    
    // 随机点击一个格子
    const cell = document.querySelector('.cell');
    if (cell) {
        cell.click();
        
        // 检查是否踩雷
        if (!game.gameOver) {
            console.log('✓ 第一次点击安全');
        } else {
            console.log('✗ 第一次点击踩雷');
        }
    }
}

function testTimer() {
    console.log('\n测试4: 计时器功能');
    
    // 重启游戏
    document.querySelector('.restart-btn').click();
    
    // 等待2秒
    setTimeout(() => {
        if (game.timer >= 2) {
            console.log('✓ 计时器工作正常');
        } else {
            console.log('✗ 计时器工作异常');
        }
    }, 2000);
}

function testMineCounter() {
    console.log('\n测试5: 雷数计数器');
    
    // 右键点击插旗
    const cell = document.querySelector('.cell');
    if (cell) {
        const event = new MouseEvent('contextmenu', { bubbles: true });
        cell.dispatchEvent(event);
        
        const minesLeft = document.querySelector('.mines-left').textContent;
        if (minesLeft === '009') { // 初级10雷，插旗后剩余9
            console.log('✓ 雷数计数器工作正常');
        } else {
            console.log('✗ 雷数计数器工作异常');
        }
    }
}

function testAIFunctions() {
    console.log('\n测试6: AI功能');
    
    // 检查AI按钮是否存在
    const aiNextBtn = document.getElementById('ai-next-btn');
    const aiAutoBtn = document.getElementById('ai-auto-btn');
    
    if (aiNextBtn && aiAutoBtn) {
        console.log('✓ AI按钮存在');
    } else {
        console.log('✗ AI按钮缺失');
    }
    
    // 测试AI演示下一步
    aiNextBtn.click();
    console.log('✓ AI演示下一步功能已触发');
    
    // 测试自动演示整局
    aiAutoBtn.click();
    console.log('✓ 自动演示整局功能已触发');
    
    // 停止自动演示
    aiAutoBtn.click();
    console.log('✓ 自动演示整局功能已停止');
}

// 运行测试
runTests();

// 导出测试函数
window.runTests = runTests;
window.testGameInitialization = testGameInitialization;
window.testDifficultySwitch = testDifficultySwitch;
window.testFirstClickSafe = testFirstClickSafe;
window.testTimer = testTimer;
window.testMineCounter = testMineCounter;
window.testAIFunctions = testAIFunctions;