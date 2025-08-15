phina.define("WaveU", {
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
      this.SetY = Y;
      this.SetVX = -15;
      this.SetVY = 0;
      this.SetCHARA = "U";
      

      Bullet_U(this.SetX,this.SetY,this.SetVX,this.SetVY,this.SetCHARA).addChildTo(E_BulletGroup);
      

    },

    update: function() {

      if(this.E_Time[this.E_Cnt] == this.timer){
        this.E_Cnt++;
        Bullet_U(this.SetX,this.SetY,this.SetVX,this.SetVY,this.SetCHARA).addChildTo(E_BulletGroup);
        if(this.E_Time.length <= this.E_Cnt){
          this.remove();

        }

      }      

      this.timer++;
    },

    SetEnemy: function(){
      
    },


});



