const canvas = document.getElementsByClassName('grid-container')
const text = document.getElementById('text')
const random = document.getElementById('random')
const win = document.getElementById('wins')
const button = document.getElementById('btn')

//Always create global arrays if you want to generate static numbers
let wins = []

function getRandomNumber() {

    //Always create local arrays if you want the numbers to change with events
    let nums = []
    
    for(let i = 0; i <= 2; i++) {

        let num = Math.floor(Math.random() * 10) 
        nums.push(num)
        
        
    }
    
    random.innerHTML = `Your Numbers: ${nums}\n`
    matchNumbers(nums)
}

function matchNumbers(nums) {


    if(wins.length < 1) {

        for(let i = 0; i <= 2; i++) {
            
            let win = Math.floor(Math.random() * 10)
            wins.push(win)
    
        }   

    }
    
    win.innerHTML = `Winning Number: ${wins}\n`
    if(nums === wins) {
            
       
        text.innerHTML = "<label>You got lucky!</label>" 
            
        
            
    } 

    console.log(nums, wins)
}

