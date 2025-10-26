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



BtnSing.addEventListener('click', (e) => {
    e.preventDefault();
    ProfEl.classList.add('active');
    singPage.classList.remove('active');
    content.classList.remove('blur');
    headerArea.classList.remove('blur');
    // BtnLS.classList.add('active');
    BtnLS.innerHTML = ``;
    ProfEl.innerHTML = `
                        <i class="fa-regular fa-user"></i>
                        <p class="Full-Name">${NamePr.value}</p>
                        `;
    
    console.log(NamePr.value);
    console.log(BtnLS);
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