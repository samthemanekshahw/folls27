phina.define("DanmakuS", {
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
      
      this.tweener
      .clear()
      .to({y:100}, 1500,"easeOutSine")
      .wait(50)                               
      .call(function(){

      })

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

      var CHARA =  'S';
      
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
        add: action([
          action([
            fire(direction('$rand * 40 -30', 'aim'), speed(0, 'sequence'), bullet()),
            vanish(),
          ]),
        ]),
        top1: action([
          repeat(30, [
            actionRef('add'),
            actionRef('radiation'),
            wait(14),
          ]),
          wait(10),
        ]),
        radiation: action([
          fire(direction(-20, 'sequence'), speed(18), bullet()),
          repeat(4, [
            fire(direction(10, 'sequence'), speed(18), bullet()),
          ]),
        ])
      });

      this.runner = danmaku.createRunner(bulletConfig);
      
    },

});



