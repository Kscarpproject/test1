document.addEventListener('DOMContentLoaded', () => {
    const banner = document.getElementById('step-1-banner');
    const openBtn = document.getElementById('open-survey-btn');
    const step2Form = document.getElementById('step-2-form');
    const googleFormUrl = "https://docs.google.com/forms/d/1LetYQoOUZXE0VvH-mhM5tZz9iCy8cRH7YCdj880y-TU/viewform"; // 사용자가 주신 링크의 viewform 버전

    function handleSurveyClick() {
        // 구글 설문지 새 창으로 열기 (유저가 주신 주소 사용)
        window.open(googleFormUrl, '_blank');

        // 설문 완료 후 돌아와서 정보를 남겨달라는 환기 효과 (필요 시 강조 애니메이션 추가 가능)
        banner.style.opacity = '0.6';
    }

    banner.addEventListener('click', handleSurveyClick);
    openBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // 배너 클릭 중복 방지
        handleSurveyClick();
    });

    const finalForm = document.getElementById('final-lead-form');
    finalForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = e.target.querySelector('button');
        const originalBtnText = submitBtn.textContent;

        // 제출 중 상태 표시
        submitBtn.disabled = true;
        submitBtn.textContent = '제출 중...';

        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        const address = document.getElementById('address').value;

        const formData = { name, phone, email, address };
        console.log('최종 제출 데이터:', formData);

        // 구글 스크립트 URL (유저가 배포 후 생성된 URL을 여기에 넣어야 함)
        const SCRIPT_URL = "YOUR_GOOGLE_SCRIPT_URL_HERE";

        try {
            // 실제 배포 전까지는 콘솔 로그만 출력하고 성공 처리 (테스트용)
            // 배포 후 아래 fetch 주석을 해제하고 SCRIPT_URL에 주소를 넣으면 시트에 실시간 저장됩니다.
            /*
            await fetch(SCRIPT_URL, {
                method: 'POST',
                body: JSON.stringify(formData),
            });
            */

            const container = document.getElementById('survey-flow');
            container.innerHTML = `
                    <div style="text-align: center; padding: 2rem;" class="fade-in">
                        <div style="font-size: 3rem; margin-bottom: 1rem;">🎁</div>
                        <h2 style="color: #14b8a6; margin-bottom: 1rem;">신청이 완료되었습니다!</h2>
                        <p style="line-height: 1.6; color: #fff;">${name}님, 정성스러운 설문 참여 감사합니다.<br><strong>참여하신 모든 분께 드리는 두피 탈모 영양제</strong>를 곧 발송해 드리겠습니다.</p>
                        <p style="margin-top: 1.5rem; color: #94a3b8; font-size: 0.9rem;">배송 시작 시 안내 문자를 보내드립니다.</p>
                    </div>
            `;
        } catch (error) {
            console.error('제출 실패:', error);
            alert('제출 중 오류가 발생했습니다. 다시 시도해주세요.');
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
        }
    });
});
