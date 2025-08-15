phina.define("WaveJ", {
  superClass: "DisplayElement",
  init: function(X,Y,VX,VY) {
    this.superInit();

    this.runner =  null;

    this.vx = VX;
    this.vy = VY;

    this.timer = 0;

    this.E_Time = [0,10,20,30,40,50,60,70,80,90,100,110,120,130,140,150,160];
    this.E_Cnt = 0;

    this.SetX = 0;      
    this.SetY = 900;
    this.SetVX = 20;
    this.SetVY = 10;
    this.SetCHARA = "J";
    
  },

  update: function() {

    if(this.E_Time[this.E_Cnt] == this.timer){
      this.E_Cnt++;
      Enemy_Bullet(0,this.SetY,this.SetVX,this.SetVY,this.SetCHARA).addChildTo(E_BulletGroup);
      Enemy_Bullet(SCREEN_WIDTH,this.SetY,-this.SetVX,this.SetVY,this.SetCHARA).addChildTo(E_BulletGroup);
      this.SetY-= 100;
      if(this.E_Time.length <= this.E_Cnt){
        this.remove();

      }

    }

    this.timer++;
  },

  SetEnemy: function(){
    
  },


});
