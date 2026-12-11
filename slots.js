const canvas = document.getElementsByClassName('grid-container')
const text = document.getElementById('text')
const random = document.getElementById('random')
const win = document.getElementById('wins')
const pots = document.getElementById('pot')
const button = document.getElementById('btn')

//Always create global arrays if you want to generate static numbers
let wins = []
let pot = 6

function getRandomNumber() {

    //Always create local arrays if you want the numbers to change with events
    let nums = []
    
    for(let i = 0; i <= 2; i++) {

        let num = Math.floor(Math.random() * 10) 
        nums.push(num)
        
    }
    
    random.innerHTML = `Your Numbers: ${nums}\n`
    winNumbers(nums)
}

function winNumbers(nums) {


    if(nums[0] === nums[1] && nums[0] === nums[2]) {

        text.innerHTML = "<label>You Hit the Jackpot!</label>" 
        pot += 1000

    } else if(nums[0] === nums[1]) {
            
        pot += 50
        text.innerHTML = "<label>You got a Pair!</label>" 
            
    } else if(pot === 0) {

        return text.innerHTML = "<label>You are out of Money!</label>"
    }

    pots.innerHTML = `Bet Amount: ${pot}`
    pot--
    
}