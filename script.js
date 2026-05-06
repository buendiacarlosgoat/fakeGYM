function updateTime() {
    const now = new Date(Date.now() + 10 * 60 * 1000);
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    document.getElementById('time').textContent = `${hours}:${minutes}`;
}

function updateMessageDates() {
    const now = new Date();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    document.getElementById('msg-time-1').textContent = `${month}月${day}日 22:09`;
    document.getElementById('msg-time-2').textContent = `${month}月${day}日 22:09`;
    document.getElementById('msg-time-3').textContent = `${month}月${day}日 22:19`;
}

updateTime();
updateMessageDates();
setInterval(updateTime, 1000);

function goBack() {
    if (window.history.length > 1) {
        window.history.back();
    } else {
        alert('这是首页');
    }
}

const editableElements = document.querySelectorAll('[contenteditable="true"]');
editableElements.forEach(element => {
    element.addEventListener('blur', () => {
        const originalText = element.dataset.originalText;
        if (originalText && element.textContent !== originalText) {
            console.log('文本已修改:', element.textContent);
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    editableElements.forEach(element => {
        element.dataset.originalText = element.textContent;
    });
});

editableElements.forEach(element => {
    element.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            element.blur();
        }
    });
});