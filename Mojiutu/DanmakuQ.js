phina.define("DanmakuQ", {
    superClass: "DisplayElement",
    init: function(X,Y,VX,VY) {
      this.superInit();

      this.x = X;
      this.y = Y;
      this.runner =  null;

      this.vx = VX;
      this.vy = VY;

      this.width = 50;
      this.height = 50;





      var self = this;
      self.createDanmaku();
      

    },

    update: function() {

      this.x += this.vx;
      this.y += this.vy;
      
      if (this.runner) {
        this.runner.x = this.x;
        this.runner.y = this.y;
        this.runner.update();
      }
    },


    createDanmaku: function(){

      var CHARA =  'Q';
      
      var bulletConfig = {
        // 敵が狙うターゲット
        target: GAMEMAIN.player,        
        // 弾が発射された時に呼ばれる関数
        createNewBullet: function(runner) {
          // シーンのfireBulletイベントを発火する
          this.flare("fireBullet", { runner: runner,CHARA: CHARA});
        }.bind(GAMEMAIN),
      };

      
      bulletml.dsl();
      var danmaku = new bulletml.Root({
        top: action([
          repeat(500, [
             fire(direction(15, 'sequence'), speed(11, 'relative'), bullet()),
             wait(1),
          ]),
        ]),
      });


    
      this.runner = danmaku.createRunner(bulletConfig);
      
    },

});



