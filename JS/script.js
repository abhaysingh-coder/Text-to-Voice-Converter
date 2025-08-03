function speak() {
    let text = document.getElementById("text").value;
    if (text.lenght==0){
        alert('Enter text First')
        return
    }
    let voice = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(voice);
}
