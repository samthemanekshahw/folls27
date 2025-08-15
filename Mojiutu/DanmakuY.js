phina.define("DanmakuY", {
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
      /*
      this.tweener
      .clear()
      .by({y:200}, 1500,"easeOutSine")
      .wait(50)                               
      .call(function(){

      })*/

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

      var CHARA =  'Y';
      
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
          repeat(11, [
            repeat(40, [
              fire(direction(9, 'sequence'), speed(14), bullet()),
            ]),
            wait(60), //※
          ]),
        ]),
        stmo: action([
          repeat(10, [
            changeSpeed(speed(11), 40),
            wait(80), //※
            changeSpeed(speed(11), 1),
            wait(1),
            changeDirection(direction('$rand * 360', 'absolute'), 1),
          ]),
          vanish(),
        ])
        //※これらの引数を同じにすれば同時に拡散と射出が起こります
      });

      this.runner = danmaku.createRunner(bulletConfig);
      
    },

});



