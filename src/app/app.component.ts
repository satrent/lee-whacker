import { Component, OnInit, OnDestroy } from '@angular/core';

interface Hole {
  id: number;
  hasAnimal: boolean;
  animalType: 'mole' | 'spider' | 'rat' | 'snake' | 'eagle' | 'lee' | null;
  isVisible: boolean;
  whackCount: number; // For tracking Lee's whacks
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  holes: Hole[] = [];
  score: number = 0;
  gameActive: boolean = false;
  gameTime: number = 60;
  timeRemaining: number = 60;
  gameInterval: any;
  timerInterval: any;
  message: string = '';
  messageType: 'success' | 'error' | 'info' = 'success';
  messageTimeout: any;
  leeSpawnCounter: number = 0;

  ngOnInit() {
    this.initializeHoles();
  }

  initializeHoles() {
    this.holes = Array.from({ length: 9 }, (_, i) => ({
      id: i,
      hasAnimal: false,
      animalType: null,
      isVisible: false,
      whackCount: 0
    }));
  }

  startGame() {
    this.gameActive = true;
    this.score = 0;
    this.timeRemaining = this.gameTime;
    this.message = '';
    this.messageType = 'success';
    this.leeSpawnCounter = 0;
    this.initializeHoles();

    // Start timer
    this.timerInterval = setInterval(() => {
      this.timeRemaining--;
      if (this.timeRemaining <= 0) {
        this.endGame();
      }
    }, 1000);

    // Start game loop
    this.gameInterval = setInterval(() => {
      this.spawnAnimal();
    }, 800);
  }

  spawnAnimal() {
    if (!this.gameActive) return;

    // Find empty holes
    const emptyHoles = this.holes.filter(h => !h.hasAnimal);
    if (emptyHoles.length === 0) return;

    // Randomly select an empty hole
    const randomHole = emptyHoles[Math.floor(Math.random() * emptyHoles.length)];

    const roll = Math.random();
    let selectedAnimal: Hole['animalType'];

    if (this.leeSpawnCounter >= 8) {
      selectedAnimal = 'lee';
      this.leeSpawnCounter = 0;
    } else if (roll < 0.15) {
      selectedAnimal = 'eagle';
      this.leeSpawnCounter++;
    } else if (roll < 0.35) {
      selectedAnimal = 'lee';
      this.leeSpawnCounter = 0;
    } else {
      const creepyTypes: ('mole' | 'spider' | 'rat' | 'snake')[] = ['mole', 'spider', 'rat', 'snake'];
      selectedAnimal = creepyTypes[Math.floor(Math.random() * creepyTypes.length)];
      this.leeSpawnCounter++;
    }

    randomHole.animalType = selectedAnimal;
    randomHole.hasAnimal = true;
    randomHole.isVisible = true;
    randomHole.whackCount = 0;

    const hideDelay = selectedAnimal === 'eagle'
      ? 3000
      : selectedAnimal === 'lee'
        ? 3500
        : 2000 + Math.random() * 1000;

    const currentAnimal = selectedAnimal;
    setTimeout(() => {
      if (randomHole.hasAnimal && randomHole.animalType === currentAnimal) {
        this.clearHole(randomHole, 300);
      }
    }, hideDelay);
  }

  private clearHole(hole: Hole, delay: number = 200) {
    hole.isVisible = false;
    hole.hasAnimal = false;
    setTimeout(() => {
      hole.animalType = null;
      hole.whackCount = 0;
    }, delay);
  }

  whack(hole: Hole) {
    if (!this.gameActive || !hole.hasAnimal || !hole.isVisible) return;

    switch (hole.animalType) {
      case 'eagle':
        this.score = Math.max(0, this.score - 10);
        this.showMessage('Oh no! You whacked the eagle! -10 points', 'error');
        this.clearHole(hole);
        break;
      case 'lee':
        hole.whackCount += 1;
        if (hole.whackCount >= 2) {
          this.score += 30;
          this.showMessage('Boom! You caught Lee! +30 points!', 'success');
          this.clearHole(hole);
        } else {
          this.showMessage('Lee is stunned! Whack him again for bonus points!', 'info');
        }
        break;
      default:
        this.score += 10;
        this.showMessage('+10 points!', 'success');
        this.clearHole(hole);
        break;
    }
  }

  showMessage(text: string, type: 'success' | 'error' | 'info') {
    this.message = text;
    this.messageType = type;
    if (this.messageTimeout) {
      clearTimeout(this.messageTimeout);
    }
    this.messageTimeout = setTimeout(() => {
      this.message = '';
    }, 2000);
  }

  endGame() {
    this.gameActive = false;
    clearInterval(this.gameInterval);
    clearInterval(this.timerInterval);
    this.holes.forEach(hole => {
      hole.hasAnimal = false;
      hole.isVisible = false;
      hole.animalType = null;
      hole.whackCount = 0;
    });
    this.leeSpawnCounter = 0;
    this.showMessage(`Game Over! Final Score: ${this.score}`, 'success');
  }

  ngOnDestroy() {
    if (this.gameInterval) clearInterval(this.gameInterval);
    if (this.timerInterval) clearInterval(this.timerInterval);
    if (this.messageTimeout) clearTimeout(this.messageTimeout);
  }
}

