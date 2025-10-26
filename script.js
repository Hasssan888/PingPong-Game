const loginPage = document.querySelector('.login-page');
const singPage = document.querySelector('.sing-page');
const closeBtns = document.querySelectorAll('.fa-xmark');
const content = document.querySelector('.content');
const headerArea = document.querySelector('.header-area');
const switchToLogPge = document.querySelector('.Creat-account');
const switchToSingPge = document.querySelector('.Already-have');
const NamePr = document.querySelector('.namePr');
const BtnSing = document.querySelector('.btn-s');
const ProfEl = document.querySelector('.profile');
const BtnLS = document.querySelector('.btn-ls');
const MenuPro = document.querySelector('.menu-prof');
const LogOut = document.querySelector('.lout');


LogOut.addEventListener('click', () => {
    ProfEl.innerHTML = ``;
    BtnLS.innerHTML = `
        <button class="btn log">LOGIN UP</button>
        <button class="btn sin">SIGN IN</button>
    `
})

ProfEl.addEventListener('mouseenter', () => {
    MenuPro.classList.add('active');
})

MenuPro.addEventListener('mouseleave', () => {
    MenuPro.classList.remove('active');
})



BtnSing.addEventListener('click', (e) => {
    e.preventDefault();

    const fullName = NamePr.value.trim();
    if (fullName === "")
        return alert("Please enter your name");
    
    localStorage.setItem('FullName', fullName);

    ProfEl.classList.add('active');
    singPage.classList.remove('active');
    content.classList.remove('blur');
    headerArea.classList.remove('blur');
    // BtnLS.classList.add('active');
    BtnLS.innerHTML = ``;
    ProfEl.innerHTML = `
        <i class="fa-regular fa-user"></i>
        <p class="Full-Name">${fullName}</p>
    `;

});

window.addEventListener('load', () => {
    const savedName = localStorage.getItem('FullName');
    if (savedName) {
        BtnLS.innerHTML = ``;
        ProfEl.classList.add('active');
        ProfEl.innerHTML = `
            <i class="fa-regular fa-user"></i>
            <p class="Full-Name">${savedName}</p>
        `;
    }
})

// فتح login
document.querySelector('.log').addEventListener('click', () => {
    loginPage.classList.add('active');
    content.classList.add('blur');
    headerArea.classList.add('blur');

});

// فتح sign-up
document.querySelector('.sin').addEventListener('click', () => {
    singPage.classList.add('active');
    content.classList.add('blur');
    headerArea.classList.add('blur');
});

// إغلاق الصفحات
closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        loginPage.classList.remove('active');
        singPage.classList.remove('active');
        content.classList.remove('blur');
        headerArea.classList.remove('blur');
    });
});


// window.addEventListener('click', (e) => {
//     if (e.target.classList.contains('login-page') || e.target.classList.contains('sing-page')) {
//         e.target.classList.remove('active');
//         document.querySelector('.content').classList.remove('blur');
//         headerArea.classList.remove('blur');

//     }
// })

// document.addEventListener('keydown', (e) => {
//     if (e.key === 'Escape' || e.key === 'Q' || e.key === 'q') {
//         loginPage.classList.remove('active');
//         singPage.classList.remove('active');
//         content.classList.remove('blur');
//         headerArea.classList.remove('blur');
//     }
// })

switchToLogPge.addEventListener('click', () => {
    loginPage.classList.remove('active');
    singPage.classList.add('active');
})

switchToSingPge.addEventListener('click', () => {
    singPage.classList.remove('active');
    loginPage.classList.add('active');
})