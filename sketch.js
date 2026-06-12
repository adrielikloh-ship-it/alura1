let monalisaSketch = (p) => {
    let mouseX, mouseY;
    
    // Cores originais da Monalisa
    const colors = {
        skin: p.color(219, 180, 140),      // Tom de pele
        darkSkin: p.color(180, 140, 100),  // Sombra na pele
        eyeWhite: p.color(245, 243, 238),  // Branco dos olhos
        eyeBrown: p.color(101, 67, 33),    // Marrom dos olhos
        eyePupil: p.color(30, 20, 10),     // Pupila
        hair: p.color(70, 50, 30),         // Cabelo
        background: p.color(160, 130, 90), // Fundo
        lips: p.color(200, 100, 80),       // Lábios
        clothe: p.color(40, 30, 20)        // Roupa
    };

    p.setup = function() {
        let container = document.getElementById('p5-container');
        let width = Math.min(600, window.innerWidth - 60);
        let canvas = p.createCanvas(width, width);
        canvas.parent('p5-container');
    };

    p.draw = function() {
        p.background(colors.background);
        
        // Desenhar a Monalisa
        drawMonalisa();
    };

    function drawMonalisa() {
        let centerX = p.width / 2;
        let centerY = p.height / 2;

        // Pescoço
        p.fill(colors.skin);
        p.rect(centerX - 20, centerY + 40, 40, 60);

        // Rosto
        p.fill(colors.skin);
        p.stroke(colors.darkSkin);
        p.strokeWeight(2);
        p.ellipse(centerX, centerY - 20, 120, 140);

        // Cabelo
        p.fill(colors.hair);
        p.noStroke();
        p.arc(centerX, centerY - 60, 130, 100, p.PI, p.TWO_PI);
        p.rect(centerX - 65, centerY - 30, 130, 40);

        // Orelhas
        p.fill(colors.darkSkin);
        p.ellipse(centerX - 65, centerY - 20, 20, 35);
        p.ellipse(centerX + 65, centerY - 20, 20, 35);

        // Olho esquerdo
        drawEye(centerX - 30, centerY - 30, 25, 35);

        // Olho direito
        drawEye(centerX + 30, centerY - 30, 25, 35);

        // Sobrancelhas
        p.stroke(colors.hair);
        p.strokeWeight(3);
        p.noFill();
        p.arc(centerX - 30, centerY - 55, 25, 15, p.PI, p.TWO_PI * 0.75);
        p.arc(centerX + 30, centerY - 55, 25, 15, p.PI * 0.25, p.PI);

        // Nariz
        p.stroke(colors.darkSkin);
        p.strokeWeight(2);
        p.line(centerX, centerY - 15, centerX, centerY + 10);
        p.line(centerX - 8, centerY + 10, centerX, centerY + 10);
        p.line(centerX + 8, centerY + 10, centerX, centerY + 10);

        // Lábios - Sorriso enigmático
        p.stroke(colors.lips);
        p.strokeWeight(2);
        p.noFill();
        p.arc(centerX, centerY + 25, 50, 30, 0, p.PI);

        // Sombras faciais
        p.stroke(colors.darkSkin);
        p.strokeWeight(1);
        p.line(centerX - 60, centerY - 10, centerX - 50, centerY + 5);
        p.line(centerX + 60, centerY - 10, centerX + 50, centerY + 5);

        // Roupa
        p.fill(colors.clothe);
        p.rect(centerX - 70, centerY + 100, 140, 80);
        
        // Detalhe da roupa
        p.stroke(colors.darkSkin);
        p.strokeWeight(1);
        p.arc(centerX, centerY + 100, 60, 40, 0, p.PI);
    }

    function drawEye(x, y, w, h) {
        // Branco do olho
        p.fill(colors.eyeWhite);
        p.stroke(colors.eyeBrown);
        p.strokeWeight(1);
        p.ellipse(x, y, w, h);

        // Calcular direção do olhar
        let dx = p.mouseX - x;
        let dy = p.mouseY - y;
        let angle = p.atan2(dy, dx);
        let distance = p.min(p.dist(x, y, p.mouseX, p.mouseY), 15);

        // Pupila que segue o mouse
        let pupilX = x + p.cos(angle) * distance * 0.4;
        let pupilY = y + p.sin(angle) * distance * 0.4;

        p.fill(colors.eyePupil);
        p.noStroke();
        p.ellipse(pupilX, pupilY, 8, 10);

        // Brilho nos olhos
        p.fill(255, 255, 255, 150);
        p.ellipse(pupilX + 2, pupilY - 2, 3, 3);
    }

    p.mouseMoved = function() {
        mouseX = p.mouseX;
        mouseY = p.mouseY;
    };

    p.windowResized = function() {
        if (document.getElementById('p5-container')) {
            let container = document.getElementById('p5-container');
            let width = Math.min(600, window.innerWidth - 60);
            p.resizeCanvas(width, width);
        }
    };
};

let sketch = new p5(monalisaSketch);