// 8 denelik


function changePass() {
    const Chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz&*23456789';
    // sifre uchun bos yer deyisen
    let pas = ""

    for (let i = 0; i < 8; i++) {
        const random = Math.floor(Math.random() * Chars.length)
        pas += Chars[random]
    }


    document.getElementById('password').value = pas
}


changePass()