const exams = [
    { 
        code: "241201", 
        name: "Modern Poetry", 
        dateStr: "April 30, 2026", 
        dateTime: "2026-04-30T13:30:00+06:00",
        credits: 4,
        marks: 100,
        classHours: "60 hrs",
        details: {
            topics: [
                "Ahmad Shawqi: Al-Shawqiyat, Qasidat al-Hamziyya al-Nabawiyya",
                "Hafiz Ibrahim: Diwan Hafiz Ibrahim, Qasidat Tahiyyat al-Am al-Hijri",
                "Ma'ruf al-Rusafi: Diwan Ma'ruf al-Rusafi, Ila al-Shubban, al-Yatim fi al-Id"
            ]
        }
    },
    { 
        code: "241203", 
        name: "History of Arabic Literature", 
        dateStr: "May 03, 2026", 
        dateTime: "2026-05-03T13:30:00+06:00",
        credits: 4,
        marks: 100,
        classHours: "60 hrs",
        details: {
            subtitle: "(1798-Till now)",
            topics: [
                "Origin and development of modern Arabic prose and poetry",
                "Leading modern poets and writers",
                "Novel, Short stories, Drama and Maqalah",
                "Journalism in Arabic, its Origin and Development",
                "Islamic literature in Arabic"
            ],
            books: [
                "Jurji Zaydan: Tarikh al-Adab al-Lughat al-Arabiyya",
                "Ahmad Hasan al Zayyat: Tarikh al-Adab al-Arabi",
                "R.A. Nicholson: A Literary History of the Arabs"
            ]
        }
    },
    { 
        code: "241205", 
        name: "Arabic Literary Criticism", 
        dateStr: "May 06, 2026", 
        dateTime: "2026-05-06T13:30:00+06:00",
        credits: 4,
        marks: 100,
        classHours: "60 hrs",
        details: {
            books: [
                "Qudama b. J'afar: Naqd al-Nathr",
                "Taha Husain: Min Hadith al-Shir wa al-Nathr"
            ]
        }
    },
    { 
        code: "241207", 
        name: "Modern Prose (Novel and Drama)", 
        dateStr: "May 10, 2026", 
        dateTime: "2026-05-10T13:30:00+06:00",
        credits: 4,
        marks: 100,
        classHours: "60 hrs",
        details: {
            prescribed: [
                "Mahmud Taimur: Ihsan lillah (Novel)",
                "Nazib Kilani: Rihlatun ilallah (Novel)",
                "Mustafa Kamil: Fath al-Andalus (Drama)"
            ]
        }
    },
    { 
        code: "241209", 
        name: "`Ilmul Kalam", 
        dateStr: "May 13, 2026", 
        dateTime: "2026-05-13T13:30:00+06:00",
        credits: 4,
        marks: 100,
        classHours: "60 hrs",
        details: {
            prescribed: [
                "Al-Tafta zani: Sharh al-Aqaid al-Nasafi"
            ],
            recommended: [
                "Dr. A.N.M Raisuddin: Al-Kalam",
                "Principal professor Md.Fazlul Rahman: Aqaid al-Islam",
                "Imam Al Gazali: Yahya Ulmum al-Din",
                "Maulana Shah Waliullah: Mirtur Age o Pore"
            ]
        }
    },
    { 
        code: "241211", 
        name: "Communicative Arabic-IV", 
        dateStr: "May 18, 2026", 
        dateTime: "2026-05-18T13:30:00+06:00",
        credits: 4,
        marks: 100,
        classHours: "60 hrs",
        details: {
            prescribed: [
                "Al-Arabia Lil-Hayatil Yaomiyyah, 4th Vol. Dr. Gias Uddin, Md. Abul Kalam Azad, Bangladesh Open University, CALP"
            ]
        }
    },
    { 
        code: "241213", 
        name: "History of Islam (750-1258AD)", 
        dateStr: "May 21, 2026", 
        dateTime: "2026-05-21T13:30:00+06:00",
        credits: 4,
        marks: 100,
        classHours: "60 hrs",
        details: {
            topics: [
                "Social, Political, Educational and cultural contribution of Abbasaid Rules"
            ],
            recommended: [
                "Sayyed Ameer Ali: A short History of the Sarascens",
                "P.K Hitt: History of Arabs"
            ]
        }
    },
    { 
        code: "241215", 
        name: "Studies of Arabic in Bengal", 
        dateStr: "June 07, 2026", 
        dateTime: "2026-06-07T13:30:00+06:00",
        credits: 4,
        marks: 100,
        classHours: "60 hrs",
        details: {
            topics: [
                "History of Arabic in Bengal, Entrance of Arabic, its Development expansion up to 1971",
                "Importance of educational institutions: Calcata Alia, Dhaka Alia Madrasa, Dhaka University, Rajshahi University, Islamic University, Sylhet Alia, Mustafabia Alia Madrasa, Bogra",
                "Contribution of selected persons: Ubaid Ullah, Ubaid sohrawardiy, Abdur Rahman Kashgory, Mufti Amimul Ihsam, Alaudddin Al-azhari, Abdullah Nadavi, Abdullahil Qurashi, Dr. Shirajul Haque, Syed Moazzem Hussin, Abu Nasar Wahid and Dr. md. Ishaque, Prof. A T M Musleh Uddin, Prof. Md. Ayub ali"
            ]
        }
    },
    { 
        code: "241217", 
        name: "Muslim Philosophy-2", 
        dateStr: "June 10, 2026", 
        dateTime: "2026-06-10T13:30:00+06:00",
        credits: 4,
        marks: 100,
        classHours: "60 hrs",
        details: {
            topics: [
                "Al-Tasawwuf: origin and development of sufism",
                "Main tenets of the sufi orders: Qadiriya, Chistiya, Suhrewandiya, Naqsbandiya, Shazilliya, Mujaddidiya",
                "Life and works of those who are contributed in this regards"
            ],
            recommended: [
                "Shah Waliullah: Hujat Allah al-Baligha",
                "Dr. Rashidul Alam: Muslim Darshaner Bhumika",
                "Ibn Hazm: Kitab al-Milal wal-Nihal",
                "M.M Sharif: A History of Muslim Philosophy"
            ]
        }
    }
];

const container = document.getElementById('exams-container');

exams.forEach((exam, index) => {
    const card = document.createElement('div');
    card.className = 'exam-card';

    let backContent = `
        <h4>📚 ${exam.name}</h4>
        <p><strong>CREDITS:</strong> ${exam.credits}</p>
        <p><strong>MARKS:</strong> ${exam.marks}</p>
        <p><strong>CLASS HOURS:</strong> ${exam.classHours}</p>
    `;

    if (exam.details.subtitle) {
        backContent += `<p><em>${exam.details.subtitle}</em></p>`;
    }

    if (exam.details.topics) {
        backContent += `<strong>TOPICS:</strong><ul>`;
        exam.details.topics.forEach(topic => {
            backContent += `<li>${topic}</li>`;
        });
        backContent += `</ul>`;
    }

    if (exam.details.prescribed) {
        backContent += `<strong>PRESCRIBED:</strong><ul>`;
        exam.details.prescribed.forEach(book => {
            backContent += `<li>${book}</li>`;
        });
        backContent += `</ul>`;
    }

    if (exam.details.books) {
        backContent += `<strong>BOOKS:</strong><ul>`;
        exam.details.books.forEach(book => {
            backContent += `<li>${book}</li>`;
        });
        backContent += `</ul>`;
    }

    if (exam.details.recommended) {
        backContent += `<strong>RECOMMENDED:</strong><ul>`;
        exam.details.recommended.forEach(book => {
            backContent += `<li>${book}</li>`;
        });
        backContent += `</ul>`;
    }

    card.innerHTML = `
        <div class="card-inner">
            <div class="card-front">
                <div class="subject-code">Paper: ${exam.code}</div>
                <h3 class="subject-name">${exam.name}</h3>
                <div class="exam-date">📅 ${exam.dateStr} | ⏰ 1:30 PM</div>
                
                <div class="countdown-box" id="countdown-${index}">
                    <div class="time-unit"><span id="days-${index}">00</span><label>Days</label></div>
                    <div class="time-unit"><span id="hours-${index}">00</span><label>Hrs</label></div>
                    <div class="time-unit"><span id="mins-${index}">00</span><label>Min</label></div>
                    <div class="time-unit"><span id="secs-${index}">00</span><label>Sec</label></div>
                </div>
                
                <div class="completed-badge" id="completed-${index}">
                    EXAM FINISHED ✅
                </div>
            </div>
            <div class="card-back">
                ${backContent}
            </div>
        </div>
    `;

    card.addEventListener('click', function () {
        this.classList.toggle('flipped');
    });

    container.appendChild(card);
});

function updateCountdowns() {
    const now = new Date().getTime();

    exams.forEach((exam, index) => {
        const examTime = new Date(exam.dateTime).getTime();
        const distance = examTime - now;

        const countdownBox = document.getElementById(`countdown-${index}`);
        const completedBadge = document.getElementById(`completed-${index}`);

        if (distance < 0) {
            countdownBox.style.display = 'none';
            completedBadge.style.display = 'block';
        } else {
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            document.getElementById(`days-${index}`).innerText = days < 10 ? '0' + days : days;
            document.getElementById(`hours-${index}`).innerText = hours < 10 ? '0' + hours : hours;
            document.getElementById(`mins-${index}`).innerText = minutes < 10 ? '0' + minutes : minutes;
            document.getElementById(`secs-${index}`).innerText = seconds < 10 ? '0' + seconds : seconds;
        }
    });
}

setInterval(updateCountdowns, 1000);
updateCountdowns();