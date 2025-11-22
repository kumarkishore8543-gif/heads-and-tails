let playerMove ='';
let computerMove = '';
	function computerPlayer(){
		const random = Math.random();
		if(random > 0 && random <= 0.5){
			computerMove = 'heads'
			console.log(computerMove);
		}else{
			computerMove = 'tails'
			console.log(computerMove)
		}
	}
	function play(element){
		computerPlayer(element);

		buttonHead = document.querySelector('.js-button-head').innerHTML;
		buttonTail = document.querySelector('.js-button-tail').innerHTML;
		buttonRandom = document.querySelector('.js-random');
		paraText = document.querySelector('.js-text');
		if(computerMove === element){
			paraText.innerHTML = "$ YOU WIN $";
			buttonRandom.innerHTML = element;
		}else if(computerMove !== element){
			paraText.innerHTML = "YOU LOSE !!";
			//buttonRandom.innerHTML = element;
			buttonRandom.innerHTML = computerMove;
		}else if(computerMove === element){
			paraText.innerHTML = '$ YOU WIN $';
			buttonRandom.innerHTML = element;
		}else if(computerMove !== element){
			paraText.innerHTML = 'YOU LOSE !!';
			//buttonRandom.innerHTML = element;
			buttonRandom.innerHTML = computerMove;
		}
	}