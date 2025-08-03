function state_name(){
      const id = document.querySelector('.name').value;
      if (id === 'zahra'){
        const container = document.getElementById("zahra");
        const img = container.querySelector("img") 
        let imagePath = 'img/hello.png';
        if (imagePath) {
        img.src = imagePath;
        container.style.display = 'block'
        document.querySelector('.greetings').innerHTML = 'sayebna 5alina ne5dmou bara dez doura';}
        

      }else{
      const container = document.getElementById("zahra");
      const img = container.querySelector("img") 
      let imagePath = 'img/hello.png';
       if (imagePath) {
        img.src = imagePath;
        container.style.display = 'block' } 
      document.querySelector('.greetings').innerHTML = 'mar7ba2 bik ya ' + id + '<br> ';}
      

    }
    let score = JSON.parse(localStorage.getItem('score')) || {
      wins: 0,
      losses: 0,
      ties: 0
    };



    updateScoreDisplay();
    
    function play(playerChoice) {
      const computerChoice = getComputerChoice();
      let result;

      if (playerChoice === computerChoice) {
        result = "It's a draw";
        score.ties++;
      } else if (
        (playerChoice === 'rock' && computerChoice === 'paper') ||
        (playerChoice === 'paper' && computerChoice === 'scissors') ||
        (playerChoice === 'scissors' && computerChoice === 'rock')
      ) {
        result = "You lose";
        score.losses++;
      } else {
        result = "You win";
        score.wins++;
      }

      localStorage.setItem('score', JSON.stringify(score));
      
      const resultElement = document.querySelector('.js-result');
      resultElement.innerHTML = result;
      
      // Add result classes for colors
      resultElement.className = 'js-result';
      if (result === "You win") {
        resultElement.classList.add('win');
      } else if (result === "You lose") {
        resultElement.classList.add('lose');
      } else {
        resultElement.classList.add('tie');
      }
      
      document.querySelector('.moves').innerHTML = `You picked:<img src="img/${playerChoice}-move.png" class="move_pick"> Computer picked: <img src="img/${computerChoice}-move.png" class="move_pick">`;
      
    
    

      updateScoreDisplay();
      showBattleImage(playerChoice, computerChoice, result);
    }


    function showBattleImage(playerChoice, computerChoice, result) {
      const container = document.getElementById("battleImageContainer");
      const img = container.querySelector("img");

      let imagePath = '';

      if (result === "It's a draw") {
        imagePath = 'img/draw.gif';
      } else if (result === "You lose") {
        imagePath = 'img/loser.png';
      }else if (playerChoice === 'rock' && computerChoice === 'scissors') {
        imagePath = 'img/rock_vs_scissors.jpg';
      } else if (playerChoice === 'paper' && computerChoice === 'rock') {
        imagePath = 'img/rock_vs_paper.jpg';
      } else if (playerChoice === 'scissors' && computerChoice === 'paper') {
        imagePath = 'img/scissors_vs_paper.jpg';
      }

      if (imagePath) {
        img.src = imagePath;
        container.style.display = 'block';

        setTimeout(() => {
          container.style.display = 'none';
        }, 3000);
      } else {
        container.style.display = 'none'; // fallback
      }
  }



    function reset() {
      score = { wins: 0, losses: 0, ties: 0 };
      localStorage.setItem('score', JSON.stringify(score));
      updateScoreDisplay();
    }

    function updateScoreDisplay() {
      const total = score.wins + score.losses + score.ties;
      const winRate = total > 0 ? ((score.wins / total) * 100).toFixed(1) : 0;
      
      document.getElementById('scoreDisplay').innerHTML = `
        <div>Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}</div>
        <div class="win-rate">Win Rate: ${winRate}% | Total Games: ${total}</div>
      `;
    }

    function getComputerChoice() {
      const randomNumber = Math.random();
      if (randomNumber < 1 / 3) {
        return 'rock';
      } else if (randomNumber < 2 / 3) {
        return 'paper';
      } else {
        return 'scissors';
      }
    }
    
    