let interviewList = [];
let rejectList = []
let currentStatus = 'all'

let total = document.getElementById('total');
let InterviewCount = document.getElementById('InterviewCount')
let RejectCount = document.getElementById('RejectCount');

const allFilterBtn = document.getElementById('all-filter-btn')
const interviewFilterBtn = document.getElementById('interview-filter-btn')
const rejectedFilterBtn = document.getElementById('rejected-filter-btn')

const allCardSection = document.getElementById('allCards');
const mainContainer = document.querySelector('main')
const filterSection = document.getElementById('filtered-section')





function calculateCount() {
    total.innerText = allCardSection.children.length //3
    InterviewCount.innerText = interviewList.length
    RejectCount.innerText = rejectList.length
}

calculateCount()

// step 1;
function toggleStyle(id) {
    // adding gray bg for all
    allFilterBtn.classList.add('bg-gray-300', 'text-black')
    interviewFilterBtn.classList.add('bg-gray-300', 'text-black')
    rejectedFilterBtn.classList.add('bg-gray-300', 'text-black')

    // if any button has black then remove
    allFilterBtn.classList.remove('bg-black', 'text-white')
    interviewFilterBtn.classList.remove('bg-black', 'text-white')
    rejectedFilterBtn.classList.remove('bg-black', 'text-white')

    // console.log(id);
    const selected = document.getElementById(id)//this is the button that clicked for filter

    currentStatus = id
    console.log(currentStatus);
    // console.log(selected);

    // adding black bg for current button
    selected.classList.remove('bg-gray-300', 'text-black')
    selected.classList.add('bg-black', 'text-white')
    // step 1 finish

    // show and hidden particular section
    // step 4 start
    // filtering while clicking the filter button (All, Thriving, Struggling)
    if (id == 'interview-filter-btn') {
        allCardSection.classList.add('hidden');
        filterSection.classList.remove('hidden')
        renderThriving()
    } else if (id == 'all-filter-btn') {
        allCardSection.classList.remove('hidden');
        filterSection.classList.add('hidden')
    } else if (id == 'rejected-filter-btn') {
        allCardSection.classList.add('hidden');
        filterSection.classList.remove('hidden')
        renderStruggling()
    }
}


// step 2 delegation
mainContainer.addEventListener('click', function (event) {
    if (event.target.classList.contains('interview-btn')) {
        const parenNode = event.target.parentNode.parentNode;

        const jobName = parenNode.querySelector('.jobName').innerText
        const light = parenNode.querySelector('.light').innerText
        const water = parenNode.querySelector('.water').innerText
        const status = parenNode.querySelector('.status').innerText
        const notes = parenNode.querySelector('.notes').innerText

        parenNode.querySelector('.status').innerText = 'Interview'

        const cardInfo = {
            jobName,
            light,
            water,
            status: 'Interview',
            notes
        }

        const plantExist = interviewList.find(item => item.jobName == cardInfo.jobName)

    if (!plantExist) {
            interviewList.push(cardInfo)
        }

        // step 2 finish
        // removing the plant from struggling list
        rejectList = rejectList.filter(item => item.jobName != cardInfo.jobName)

    // after remove rerender the html
        if (currentStatus == 'rejected-filter-btn') {
            renderStruggling()
        }

         calculateCount()


    } else if (event.target.classList.contains('reject-btn')) {
        const parenNode = event.target.parentNode.parentNode;

        const jobName = parenNode.querySelector('.jobName').innerText
        const light = parenNode.querySelector('.light').innerText
        const water = parenNode.querySelector('.water').innerText
        const status = parenNode.querySelector('.status').innerText
        const notes = parenNode.querySelector('.notes').innerText

        parenNode.querySelector('.status').innerText = 'Rejected'

        const cardInfo = {
            jobName,
            light,
            water,
            status: 'Rejected',
            notes
        }

        const plantExist = rejectList.find(item => item.jobName == cardInfo.jobName)

    if (!plantExist) {
            rejectList.push(cardInfo)
        }

        // removing the plant from thriving list
        interviewList = interviewList.filter(item => item.jobName != cardInfo.jobName)

    // console.log(interviewList);

        // after remove rerender the html
        if (currentStatus == "interview-filter-btn") {
            renderThriving();
        }
        calculateCount()

    }

})

// step 3  html file create
function renderThriving() {
    // make the filterSection empty every time
    filterSection.innerHTML = ''

    // crating innerHtml
    for (let interview of interviewList) {
        console.log(interview);

        let div = document.createElement('div');
        div.className = 'card flex justify-between border p-8'
        div.innerHTML = `
         <div class="space-y-6">
                    <!-- part 1 -->
                    <div>
                        <p class="jobName text-4xl">${interview.jobName}</p>
                      <p class="opacity-50">React native Dev</p>
                    </div>

                    <!-- part 2 -->
                    <div class="flex gap-2">
                        <p class="light opacity-50">${interview.light}</p>
                        <p class="water opacity-50">${interview.water}</p>
                    </div>
                    <!-- part 3 -->
                     <p class="status bg-[#EEF4FF] w-fit py-2 px-3 rounded-md font-bold">${interview.status}</p>
                     <p class="notes">${interview.notes}</p>

                     <div class="flex gap-5">
                        <button class="interview-btn cursor-pointer border-2 border-green-500 font-bold text-green-500 rounded-md px-4 py-2">Interview</button>
                        <button class="reject-btn cursor-pointer border-2 border-red-500 text-red-500 rounded-md font-bold px-4 py-2">Reject</button>
                     </div>
                </div>

                <!-- main part 2 -->
                <div>
                    <button class="btn-delete bg-red-200 text-red-600 px-4 py-2">Delete</button>
                </div>
        `
        filterSection.appendChild(div)
    }
}

function renderStruggling() {
    // make the filterSection empty every time
    filterSection.innerHTML = ''
    // crating innerHtml
    for (let reject of rejectList) {

        let div = document.createElement('div');
        div.className = 'card flex justify-between border p-8'
        div.innerHTML = `
         <div class="space-y-6">
                    <!-- part 1 -->
                    <div>
                        <p class="jobName text-4xl font-bold">${reject.jobName}</p>
                      <p class="opacity-50">React nateve Dev</p>
                    </div>

                    <!-- part 2 -->
                    <div class="flex gap-2">
                        <p class="light opacity-50">${reject.light}</p>
                        <p class="water opacity-50">${reject.water}</p>
                    </div>
                    <!-- part 3 -->
                     <p class="status bg-[#EEF4FF] w-fit py-2 px-3 rounded-md font-bold">${reject.status}</p>
                     <p class="notes">${reject.notes}</p>

                     <div class="flex gap-5">
                        <button class="interview-btn cursor-pointer border-2 border-green-500 font-bold text-green-500 rounded-md px-4 py-2">Interview</button>
                        <button class="reject-btn cursor-pointer border-2 border-red-500 text-red-500 rounded-md font-bold px-4 py-2">Reject</button>
                     </div>
                </div>

                <!-- main part 2 -->
                <div>
                    <button class="btn-delete bg-red-200 text-red-600 px-4 py-2">Delete</button>
                </div>
        `
        filterSection.appendChild(div)
    }
}