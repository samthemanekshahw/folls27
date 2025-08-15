phina.define("WaveD", {
    superClass: "DisplayElement",
    init: function(X,Y,VX,VY) {
      this.superInit();

      this.runner =  null;

      this.vx = VX;
      this.vy = VY;

      this.timer = 0;

      this.E_Time = [5,10,15,20,25];
      this.E_Cnt = 0;

      this.SetX = SCREEN_WIDTH + 10;      
      this.SetY = GAMEMAIN.gridY.center()
      this.SetVX = -15;
      this.SetVY = 0;
      this.SetCHARA = "D";
      

      Enemy_Bullet(this.SetX,this.SetY,this.SetVX,this.SetVY,this.SetCHARA).addChildTo(E_BulletGroup);
      Enemy_Bullet(this.SetX,this.SetY -200,this.SetVX,this.SetVY,this.SetCHARA).addChildTo(E_BulletGroup);
      Enemy_Bullet(this.SetX,this.SetY-400,this.SetVX,this.SetVY,this.SetCHARA).addChildTo(E_BulletGroup);
      Enemy_Bullet(this.SetX,this.SetY-600,this.SetVX,this.SetVY,this.SetCHARA).addChildTo(E_BulletGroup);
      Enemy_Bullet(this.SetX,this.SetY +200,this.SetVX,this.SetVY,this.SetCHARA).addChildTo(E_BulletGroup);
      Enemy_Bullet(this.SetX,this.SetY +400,this.SetVX,this.SetVY,this.SetCHARA).addChildTo(E_BulletGroup);
      Enemy_Bullet(this.SetX,this.SetY +600,this.SetVX,this.SetVY,this.SetCHARA).addChildTo(E_BulletGroup);
      

    },

    update: function() {

      this.remove();
      

      this.timer++;
    },

    SetEnemy: function(){
      
    },


});



