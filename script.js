const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');



menu.addEventListener('click', () => {

    const open = nav.classList.toggle('open');

    menu.setAttribute('aria-expanded', String(open));

});



nav.querySelectorAll('a').forEach(a => {

    a.addEventListener('click', () => {

        nav.classList.remove('open');

        menu.setAttribute('aria-expanded', 'false');

    });

});



const checks = [
    ...document.querySelectorAll('#actions input')
];



let saved = [];



try {

    saved = JSON.parse(
        localStorage.getItem('oceanActions') || '[]'
    );

    if (!Array.isArray(saved)) {

        saved = [];

    }

} catch {


}



checks.forEach(c => {

    c.checked = saved.includes(c.value);

});




function update() {


    const done = checks
        .filter(c => c.checked)
        .map(c => c.value);



    try {

        localStorage.setItem(
            'oceanActions',
            JSON.stringify(done)
        );

    } catch {


    }



    document.querySelector('#progress').value =
        done.length;



    document.querySelector('#progressText').textContent =
        `${done.length} of ${checks.length} completed`;



    document.querySelector('#percent').textContent =
        `${done.length / checks.length * 100}%`;



    document.querySelector('#actionMessage').textContent =
        done.length === checks.length
            ? 'Great work! You completed your ocean action plan.'
            : '';

}



checks.forEach(c => {

    c.addEventListener('change', update);

});




document.querySelector('#reset').addEventListener('click', () => {


    checks.forEach(c => {

        c.checked = false;

    });



    update();

});



update();




const questions = [


    {
        q: 'What is the focus of SDG 14?',

        a: [
            'Clean energy',
            'Life below water',
            'Quality education'
        ],

        c: 1,

        e: 'SDG 14 focuses on conserving and sustainably using oceans, seas and marine resources.'
    },



    {
        q: 'What percentage of Earth’s surface is covered by ocean?',

        a: [
            'About 30%',
            'About 50%',
            'About 71%'
        ],

        c: 2,

        e: 'The ocean covers approximately 71% of Earth’s surface.'
    },



    {
        q: 'What can cause coral bleaching?',

        a: [
            'Unusually warm seawater',
            'Reusable bottles',
            'Recycling paper'
        ],

        c: 0,

        e: 'Heat stress can cause corals to lose the algae that provide much of their energy.'
    },



    {
        q: 'How can inland communities help protect oceans?',

        a: [
            'Dump waste into streams',
            'Reduce litter and join river cleanups',
            'Ignore waterways'
        ],

        c: 1,

        e: 'Rivers can carry waste to the ocean, so inland conservation matters.'
    },



    {
        q: 'Which choice helps reduce plastic waste?',

        a: [
            'Using disposable bags every day',
            'Leaving litter on beaches',
            'Using reusable containers'
        ],

        c: 2,

        e: 'Reusable containers can reduce demand for single-use plastic.'
    }

];



let index = 0;



let score = 0;



const counter = document.querySelector('#counter');

const question = document.querySelector('#question');

const answers = document.querySelector('#answers');

const feedback = document.querySelector('#feedback');

const next = document.querySelector('#next');




function render() {


    answers.replaceChildren();



    feedback.textContent = '';



    next.hidden = true;



    if (index === questions.length) {

        counter.textContent = 'Challenge complete';



        question.textContent =
            `You scored ${score} out of ${questions.length}!`;



        feedback.textContent =
            'Keep learning and put your knowledge into action.';



        next.textContent = 'Try again';

        next.hidden = false;

        return;

    }




    const item = questions[index];



    counter.textContent =
        `Question ${index + 1} of ${questions.length}`;



    question.textContent = item.q;




    item.a.forEach((answer, i) => {


        const b = document.createElement('button');



        b.className = 'answer';



        b.textContent = answer;




        b.addEventListener('click', () => {


            if (i === item.c) {

                score++;

            }



            [...answers.children].forEach((el, j) => {

                el.disabled = true;



                if (j === item.c) {

                    el.classList.add('correct');

                }



                else if (j === i) {

                    el.classList.add('wrong');

                }

            });




            feedback.textContent =
                (i === item.c ? 'Correct! ' : 'Not quite. ')
                + item.e;


            next.textContent =
                index === questions.length - 1
                    ? 'See results'
                    : 'Next question →';



            next.hidden = false;

        });



        answers.append(b);

    });

}




next.addEventListener('click', () => {


    if (index === questions.length) {

        index = 0;

        score = 0;

    }



    else {

        index++;

    }



    render();

});



render();
