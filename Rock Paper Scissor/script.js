 let Score = JSON.parse(localStorage.getItem('score'))|| 
            {win : 0,
            lose : 0,
            tie : 0} ;
        /*const Score = {
            win : 0,
            lose : 0,
            tie : 0
        }*/
        updateScoreElement();

        function playGame(user_move) {
            const computerchoice = pickComputerMove();
            let result='';
            if(user_move==='Rock'){
                if(computerchoice==='Rock') {
                    result = 'Tie';
                }
                if(computerchoice==='Paper') {
                    result = 'You Lose';
                }
                if(computerchoice === 'Scissor') {
                    result = 'You Win';
                }
            }
            else if (user_move==='Paper'){
                if(computerchoice==='Paper') {
                    result = 'Tie';
                }
                if(computerchoice==='Scissor') {
                    result = 'You Lose';
                }
                if(computerchoice === 'Rock') {
                    result = 'You Win';
                }
            }
            else if(user_move==='Scissor'){
                if(computerchoice==='Scissor') {
                    result = 'Tie';
                }
                else if(computerchoice==='Rock') {
                    result = 'You Lose';
                }
                else if(computerchoice === 'Paper') {
                    result = 'You Win';
                }
            }
            if(result === 'You Win') 
                Score.win = Score.win+1;
            else if(result === 'You Lose') 
                Score.lose = Score.lose+1;
            else if(result === 'Tie') 
                Score.tie = Score.tie+1;
            localStorage.setItem('score',JSON.stringify(Score));
            

            updateScoreElement();

            document.querySelector('.js-result').innerHTML = result;

            document.querySelector('.js-moves').innerHTML = `You  <img class="move-icon" src="${user_move}-emoji.png">   <img class="move-icon" src="${computerchoice}-emoji.png" > Computer `;

            /*alert(`Computer Chose ${computerchoice}. You chose ${user_move}. result is ${result} 
             Scores Win : ${Score.win}, Lose : ${Score.lose}, Tie : ${Score.tie}`);*/
        }
        function updateScoreElement(){
            document.querySelector('.js-score').innerHTML = ` Win : ${Score.win}, Lose : ${Score.lose}, Tie : ${Score.tie}`;
        }

        function pickComputerMove(){
            const num = Math.random();
            let computerchoice='';
            
            if(num>=0 && num<1/3){
                computerchoice = 'Rock';
            }
            else if(num>=1/3 && num<2/3){
                computerchoice = 'Paper';
            }
            else if(num>=2/3 && num<1){
                computerchoice = 'Scissor';
            }
        return computerchoice;
        }