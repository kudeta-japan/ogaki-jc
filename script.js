// フォーム送信処理
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('entryForm');
    const formMessage = document.getElementById('formMessage');
    const nameInput = document.getElementById('name');
    const contactInput = document.getElementById('contact');
    const emailInput = document.getElementById('email');
    const nameError = document.getElementById('nameError');
    const contactError = document.getElementById('contactError');
    const emailError = document.getElementById('emailError');

    // バリデーション関数
    function validateName(name) {
        if (!name || name.trim().length === 0) {
            return 'お名前を入力してください';
        }
        if (name.trim().length < 2) {
            return 'お名前は2文字以上で入力してください';
        }
        return '';
    }

    function validateContact(contact) {
        if (!contact || contact.trim().length === 0) {
            return '連絡先を入力してください';
        }
        if (contact.trim().length < 10) {
            return '連絡先を正しく入力してください';
        }
        return '';
    }

    function validateEmail(email) {
        if (!email || email.trim().length === 0) {
            return 'メールアドレスを入力してください';
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return '正しいメールアドレスを入力してください';
        }
        return '';
    }

    // リアルタイムバリデーション
    nameInput.addEventListener('blur', function() {
        const error = validateName(this.value);
        nameError.textContent = error;
        if (error) {
            this.classList.add('error');
        } else {
            this.classList.remove('error');
        }
    });

    contactInput.addEventListener('blur', function() {
        const error = validateContact(this.value);
        contactError.textContent = error;
        if (error) {
            this.classList.add('error');
        } else {
            this.classList.remove('error');
        }
    });

    emailInput.addEventListener('blur', function() {
        const error = validateEmail(this.value);
        emailError.textContent = error;
        if (error) {
            this.classList.add('error');
        } else {
            this.classList.remove('error');
        }
    });

    // フォーム送信処理
    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        // エラーメッセージをクリア
        nameError.textContent = '';
        contactError.textContent = '';
        emailError.textContent = '';
        formMessage.className = 'form-message';
        formMessage.textContent = '';

        // バリデーション
        const name = nameInput.value.trim();
        const contact = contactInput.value.trim();
        const email = emailInput.value.trim();
        const company = document.getElementById('company').value.trim();
        const business = document.getElementById('business').value.trim();
        const presentationEl = form.querySelector('input[name="presentation"]:checked');
        const presentation = presentationEl ? presentationEl.value : '';
        const wantedIndustry = document.getElementById('wanted_industry').value.trim();
        const referrer = document.getElementById('referrer').value.trim();

        const nameValidationError = validateName(name);
        const contactValidationError = validateContact(contact);
        const emailValidationError = validateEmail(email);

        if (nameValidationError) {
            nameError.textContent = nameValidationError;
            nameInput.classList.add('error');
            nameInput.focus();
            return;
        }

        if (contactValidationError) {
            contactError.textContent = contactValidationError;
            contactInput.classList.add('error');
            contactInput.focus();
            return;
        }

        if (emailValidationError) {
            emailError.textContent = emailValidationError;
            emailInput.classList.add('error');
            emailInput.focus();
            return;
        }

        // 送信ボタンを無効化
        const submitButton = form.querySelector('.form-submit');
        submitButton.disabled = true;
        submitButton.textContent = '送信中...';

        try {
            // TODO: ここに送信先のAPIエンドポイントまたはフォームサービスURLを設定してください
            // 例: Formspree, Google Apps Script, 自前のAPIなど
            const formActionUrl = 'https://formspree.io/f/mqedwlor';

            if (!formActionUrl) {
                // 送信先が設定されていない場合の処理
                // 実際の送信は行わず、コンソールにデータを出力（開発用）
                console.log('フォームデータ:', {
                    name: name,
                    contact: contact,
                    email: email,
                    company: company || '(未入力)',
                    business: business || '(未入力)',
                    presentation: presentation || '(未選択)',
                    wanted_industry: wantedIndustry || '(未入力)',
                    referrer: referrer || '(未入力)'
                });

                // 成功メッセージを表示（実際の送信は行われていません）
                formMessage.className = 'form-message success';
                formMessage.textContent = '送信先が設定されていません。README.mdを参照して送信先を設定してください。';
                
                // フォームをリセット
                form.reset();
                submitButton.disabled = false;
                submitButton.textContent = 'エントリーする';
                return;
            }

            // 実際の送信処理（formActionUrlが設定されている場合）
            const formData = {
                name: name,
                contact: contact,
                email: email,
                company: company || '',
                business: business || '',
                presentation: presentation || '',
                wanted_industry: wantedIndustry || '',
                referrer: referrer || ''
            };

            const response = await fetch(formActionUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                formMessage.className = 'form-message success';
                formMessage.textContent = 'エントリーが完了しました！ご参加ありがとうございます。';
                form.reset();
                
                // 成功メッセージをスクロール表示
                formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } else {
                throw new Error('送信に失敗しました');
            }

        } catch (error) {
            console.error('送信エラー:', error);
            formMessage.className = 'form-message error';
            formMessage.textContent = '送信に失敗しました。しばらく時間をおいて再度お試しください。';
            
            // エラーメッセージをスクロール表示
            formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = 'エントリーする';
        }
    });

    // エラー状態のスタイル（CSSで定義）
    const style = document.createElement('style');
    style.textContent = `
        .form-input.error,
        .form-textarea.error {
            border-color: #ff6b6b;
            box-shadow: 0 0 10px rgba(255, 107, 107, 0.3);
        }
    `;
    document.head.appendChild(style);
});
