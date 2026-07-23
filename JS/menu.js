//ダークモード
const btn = document.querySelector('#btn');
btn.addEventListener('click',() => {
    document.body.classList.toggle('dark');
});
//ローディング画面
const loadingAreaGrey = document.querySelector('#loading');
const loadingRight = document.querySelector('#loading-screen-right');
const loadingLeft = document.querySelector('#loading-screen-left');
const loadingText = document.querySelector('#loading p');
window.addEventListener('load',() => {
    loadingAreaGrey.animate(
        {
            opacity:[1,0],
            visibility:'hidden',
        },
        {
            duration:2000,
            delay:1200,
            easing:'ease',
            fill:'forwards'
        }
    );
    loadingRight.animate(
        {
            translate:['-80vh 0','-200vh 0']
        },
        {
            duration:2000,
            delay:800,
            easing:'ease',
            fill:'forwards'
        }
    );
    loadingLeft.animate(
        {
            translate:['80vh 0','200vh 0']
        },
        {
            duration:2000,
            delay:800,
            easing:'ease',
            fill:'forwards'
        }
    );
    loadingText.animate(
        [
            {
                opacity:1,
                offset:.8,
            },
            {
                opacity:0,
                offset:1,
            },
        ],
         {
            duration:1200,
            easing:'ease',
            fill:'forwards'
        }
    );
});