// Навигация
document.addEventListener('DOMContentLoaded', function() {
    // Мобильное меню
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }
    
    // Активная навигация при прокрутке
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    
    // Генератор паролей (ИСПРАВЛЕНО!)
    const generateBtn = document.getElementById('generatePassword');
    const passwordDisplay = document.getElementById('passwordDisplay');
    
    if (generateBtn && passwordDisplay) {
        generateBtn.addEventListener('click', function() {
            const length = parseInt(document.getElementById('lengthSlider').value);
            const uppercase = document.getElementById('uppercase').checked;
            const lowercase = document.getElementById('lowercase').checked;
            const numbers = document.getElementById('numbers').checked;
            const symbols = document.getElementById('symbols').checked;
            
            let charset = '';
            if (uppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
            if (lowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
            if (numbers) charset += '0123456789';
            if (symbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';
            
            if (!charset) {
                passwordDisplay.textContent = 'Выберите хотя бы один тип символов';
                passwordDisplay.style.color = 'red';
                return;
            }
            
            let password = '';
            const array = new Uint32Array(length);
            window.crypto.getRandomValues(array);
            
            for (let i = 0; i < length; i++) {
                password += charset[array[i] % charset.length];
            }
            
            passwordDisplay.textContent = password;
            passwordDisplay.style.color = 'green';
            passwordDisplay.style.fontFamily = 'monospace';
            passwordDisplay.style.fontSize = '1.2rem';
        });
    }
    
    // Слайдер длины пароля
    const lengthSlider = document.getElementById('lengthSlider');
    const lengthValue = document.getElementById('lengthValue');
    
    if (lengthSlider && lengthValue) {
        lengthSlider.addEventListener('input', function() {
            lengthValue.textContent = this.value;
        });
    }
    
    // Тест на фишинг (ИСПРАВЛЕНО!)
    window.checkEmail = function(emailNum) {
        const resultDiv = document.getElementById('quizResult');
        if (!resultDiv) return;
        
        if (emailNum === 2) {
            resultDiv.innerHTML = `
                <h4><i class="fas fa-check-circle" style="color: green; margin-right: 10px;"></i> Правильно!</h4>
                <p>Это фишинговое письмо. Признаки:</p>
                <ul style="margin: 15px 0 15px 20px;">
                    <li>Опечатка в адресе (b4nk.ru вместо bank.ru)</li>
                    <li>Срочные требования и угрозы</li>
                    <li>Запрос данных карты по email</li>
                    <li>Подозрительная ссылка</li>
                </ul>
                <p style="background: #d1fae5; padding: 10px; border-radius: 5px;">
                    <strong>Настоящий банк никогда не запрашивает CVV код по email!</strong>
                </p>
            `;
        } else {
            resultDiv.innerHTML = `
                <h4><i class="fas fa-times-circle" style="color: red; margin-right: 10px;"></i> Неправильно</h4>
                <p>Это легитимное письмо от банка. Признаки:</p>
                <ul style="margin: 15px 0 15px 20px;">
                    <li>Корректный адрес отправителя</li>
                    <li>Нет запроса паролей или данных карт</li>
                    <li>Предлагается безопасный способ проверки</li>
                </ul>
            `;
        }
        resultDiv.style.display = 'block';
        
        // Прокрутка к результату
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    
    // Чек-лист приватности в соцсетях
    const privacyCheckboxes = document.querySelectorAll('.checklist-item input[type="checkbox"]');
    privacyCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const label = this.parentElement;
            if (this.checked) {
                label.style.background = '#d1fae5';
                label.style.borderLeft = '4px solid #10b981';
            } else {
                label.style.background = '';
                label.style.borderLeft = '';
            }
        });
    });
    
    // Интерактивный тест (ИСПРАВЛЕНО!)
    const questions = document.querySelectorAll('.question');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    const progressFill = document.getElementById('progressFill');
    const currentQuestionSpan = document.getElementById('currentQuestion');
    const testResult = document.getElementById('testResult');
    
    if (questions.length > 0 && prevBtn && nextBtn && submitBtn) {
        let currentQuestionIndex = 0;
        const totalQuestions = questions.length;
        const answers = {};
        
        // Показ текущего вопроса
        function showQuestion(index) {
            questions.forEach((q, i) => {
                q.style.display = i === index ? 'block' : 'none';
            });
            
            currentQuestionSpan.textContent = index + 1;
            progressFill.style.width = `${((index + 1) / totalQuestions) * 100}%`;
            
            prevBtn.disabled = index === 0;
            nextBtn.style.display = index < totalQuestions - 1 ? 'flex' : 'none';
            submitBtn.style.display = index === totalQuestions - 1 ? 'flex' : 'none';
            
            // Прокрутка к вопросу
            questions[index].scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        
        // Переход к следующему вопросу
        nextBtn.addEventListener('click', function() {
            const currentQuestion = questions[currentQuestionIndex];
            const selected = currentQuestion.querySelector('input[type="radio"]:checked');
            
            if (!selected) {
                alert('Пожалуйста, выберите ответ');
                return;
            }
            
            answers[`q${currentQuestionIndex + 1}`] = selected.value;
            currentQuestionIndex++;
            showQuestion(currentQuestionIndex);
        });
        
        // Возврат к предыдущему вопросу
        prevBtn.addEventListener('click', function() {
            currentQuestionIndex--;
            showQuestion(currentQuestionIndex);
        });
        
        // Завершение теста
        submitBtn.addEventListener('click', function() {
            const currentQuestion = questions[currentQuestionIndex];
            const selected = currentQuestion.querySelector('input[type="radio"]:checked');
            
            if (!selected) {
                alert('Пожалуйста, выберите ответ');
                return;
            }
            
            answers[`q${currentQuestionIndex + 1}`] = selected.value;
            
            // Проверка ответов
            const correctAnswers = {
                q1: 'c',
                q2: 'c',
                q3: 'c',
                q4: 'b',
                q5: 'c'
            };
            
            let score = 0;
            let correctCount = 0;
            
            for (const q in correctAnswers) {
                if (answers[q] === correctAnswers[q]) {
                    score += 20;
                    correctCount++;
                }
            }
            
            // Показ результатов
            let message = '';
            let advice = '';
            let color = '';
            
            if (score >= 80) {
                message = 'Отлично! Вы отлично разбираетесь в кибербезопасности.';
                advice = 'Продолжайте следить за обновлениями и новыми угрозами.';
                color = '#10b981';
            } else if (score >= 60) {
                message = 'Хорошо! Вы знаете основы, но есть куда расти.';
                advice = 'Изучите раздел "Защита" для улучшения знаний.';
                color = '#f59e0b';
            } else {
                message = 'Есть над чем поработать. Безопасность - это важно!';
                advice = 'Внимательно изучите все разделы этого сайта.';
                color = '#ef4444';
            }
            
            if (testResult) {
                testResult.innerHTML = `
                    <div style="text-align: center; padding: 20px;">
                        <h3 style="margin-bottom: 20px;">Результаты теста</h3>
                        <div class="score" style="font-size: 3rem; font-weight: bold; color: ${color}; margin: 20px 0;">
                            ${score}%
                        </div>
                        <div style="margin: 15px 0; font-size: 1.1rem;">
                            Правильных ответов: ${correctCount} из ${totalQuestions}
                        </div>
                        <div style="background: #f1f5f9; padding: 20px; border-radius: 10px; margin: 20px 0;">
                            <p style="font-size: 1.2rem; margin-bottom: 10px;"><strong>${message}</strong></p>
                            <p>${advice}</p>
                        </div>
                        <div style="background: #f8fafc; padding: 20px; border-radius: 10px; margin-top: 20px; text-align: left;">
                            <h4 style="margin-bottom: 15px;">Правильные ответы:</h4>
                            <ol style="margin-left: 20px;">
                                <li style="margin-bottom: 10px;"><strong>J8#kL92!mN34</strong> - сложный пароль с символами, буквами разного регистра и цифрами</li>
                                <li style="margin-bottom: 10px;"><strong>Мошенничество через поддельные письма</strong> - фишинг использует поддельные сайты и письма</li>
                                <li style="margin-bottom: 10px;"><strong>Написать в банк через официальный сайт</strong> - никогда не переходите по ссылкам из подозрительных писем</li>
                                <li style="margin-bottom: 10px;"><strong>Раз в 1-3 месяца</strong> - регулярная смена паролей повышает безопасность</li>
                                <li style="margin-bottom: 10px;"><strong>Пароль + код из SMS/приложения</strong> - двухфакторная аутентификация использует два разных типа проверки</li>
                            </ol>
                        </div>
                        <button class="btn btn-primary" onclick="location.reload()" style="margin-top: 25px;">
                            <i class="fas fa-redo"></i> Пройти тест снова
                        </button>
                    </div>
                `;
                testResult.style.display = 'block';
                
                // Скрываем элементы теста
                document.querySelector('.question-container').style.display = 'none';
                document.querySelector('.test-controls').style.display = 'none';
                document.querySelector('.test-progress').style.display = 'none';
                
                // Прокрутка к результатам
                testResult.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
        
        // Инициализация
        showQuestion(0);
    }
    
    // Плавная прокрутка для навигационных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Пропускаем якоря для функций
            if (href === '#email1' || href === '#email2' || href === '#quizResult') {
                return;
            }
            
            e.preventDefault();
            
            if (href === '#') return;
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Инициализация чек-листа
    const checklistItems = document.querySelectorAll('.checklist-item');
    checklistItems.forEach(item => {
        const checkbox = item.querySelector('input[type="checkbox"]');
        if (checkbox && !checkbox.checked) {
            checkbox.checked = false;
        }
    });
});