function copyText(elementId) {
    // Находим текст по ID
    const textToCopy = document.getElementById(elementId).innerText;

    // Используем современный Clipboard API
    navigator.clipboard.writeText(textToCopy).then(() => {
        showToast();
    }).catch(err => {
        console.error('Ошибка копирования: ', err);
        // Резервный вариант, если API недоступен (редко)
        alert("Не удалось скопировать автоматически. Пожалуйста, выделите и скопируйте вручную.");
    });
}

function showToast() {
    const toast = document.getElementById("toast");
    toast.className = "toast show";
    
    // Скрываем уведомление через 3 секунды
    setTimeout(function(){ 
        toast.className = toast.className.replace("show", ""); 
    }, 3000);
}
