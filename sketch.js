let balls = []
let colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F']

class Ball {
  constructor(args){
    args = args || {}
    this.r = args.r || 80
    this.p = args.p || { x: random(width), y: random(height) }
    this.v = { x: random(-2, 2), y: random(-2, 2) }
    this.a = args.a || { x: 0, y: 0 }
    this.color = random(colors)
    this.mode = random(["happy", "bad"])
    this.rid = random(10000)
  }
  
  isBallInRange(){
    return dist(mouseX, mouseY, this.p.x, this.p.y) < this.r
  }
  
  escape(){
    this.v.x = random(-10, 10)
    this.v.y = random(-10, 10)
  }
  
  setHappy(){ this.mode = "happy" }
  
  update(){
    if(this.isBallInRange()){
      this.mode = "crazy"
      this.v.x = random(-10, 10)
      this.v.y = random(-10, 10)
    }
    this.v.x += this.a.x
    this.v.y += this.a.y
    this.p.x += this.v.x
    this.p.y += this.v.y
    if(this.mode == "happy"){
      this.p.y += sin(frameCount/10 + this.rid) * 3
    }
    if(this.p.x < 0 || this.p.x > width)  this.v.x *= -1
    if(this.p.y < 0 || this.p.y > height) this.v.y *= -1
  }
  
  draw(){
    push()
    translate(this.p.x, this.p.y)
    
    if(this.mode == "crazy"){
      fill(random(255), random(255), random(255))
      rotate(random(-0.2, 0.2))
    } else {
      fill(this.color)
    }
    noStroke()
    circle(0, 0, this.r)
    
    // 八隻腳
    for(let j=0; j<8; j++){
      push()
      rotate(j * TWO_PI / 8)
      stroke(this.color)
      strokeWeight(4)
      noFill()
      beginShape()
      for(let i=0; i<30; i++){
        vertex(this.r/2 + i*2, sin(i/5 + frameCount/10 + this.rid) * 10)
      }
      endShape()
      pop()
    }
    
    // 眼睛
    if(this.mode == "happy" || this.mode == "crazy"){
      fill(255);  circle(-this.r/4, -10, 25);  circle(this.r/4, -10, 25)
      fill(0);    circle(-this.r/4, -10, 8);   circle(this.r/4, -10, 8)
    } else {
      fill(255)
      arc(-this.r/4, -10, 25, 25, PI, TWO_PI)
      arc( this.r/4, -10, 25, 25, PI, TWO_PI)
    }
    
    pop()
  }
}

function setup(){
  createCanvas(windowWidth, windowHeight)
  for(let i=0; i<10; i++){
    balls.push(new Ball({ r: random(50, 100) }))
  }
}

function draw(){
  background(30, 30, 50)
  for(let ball of balls){
    ball.update()
    ball.draw()
  }
}

function mousePressed(){
  balls.push(new Ball({
    p: { x: mouseX, y: mouseY },
    r: random(40, 100)
  }))
}