phina.define("WaveB", {
    superClass: "DisplayElement",
    init: function(X,Y,VX,VY) {
      this.superInit();

      this.runner =  null;

      this.vx = VX;
      this.vy = VY;

      this.timer = 0;

      this.E_Time = [5,10,15,20,25];
      this.E_Cnt = 0;

      this.SetX = X;      
      this.SetY = 0;
      this.SetVX = 0;
      this.SetVY = 25;
      this.SetCHARA = "B";
      
      this.SetX = GAMEMAIN.gridX.center()

      Enemy_Bullet(this.SetX - 400,this.SetY,20,this.SetVY,this.SetCHARA).addChildTo(E_BulletGroup);
      Enemy_Bullet(this.SetX - 200,this.SetY,10,this.SetVY,this.SetCHARA).addChildTo(E_BulletGroup);
      Enemy_Bullet(this.SetX,      this.SetY,0,this.SetVY,this.SetCHARA).addChildTo(E_BulletGroup);
      Enemy_Bullet(this.SetX + 200,this.SetY,-10,this.SetVY,this.SetCHARA).addChildTo(E_BulletGroup);
      Enemy_Bullet(this.SetX + 400,this.SetY,-20,this.SetVY,this.SetCHARA).addChildTo(E_BulletGroup);
      Enemy_Bullet(this.SetX + 400,this.SetY,-20,this.SetVY,this.SetCHARA).addChildTo(E_BulletGroup);
      

    },

    update: function() {

      this.remove();
      

      this.timer++;
    },

    SetEnemy: function(){
      
    },


});



