phina.define("DanmakuZ", {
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

      })
*/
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

      var CHARA =  'Z';
      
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
        add3: action([
          repeat(3, [
            action([
              fire(direction(90, 'sequence'), speed(0, 'sequence'), bullet())  
            ]),
          ]),
        ]),
        top1: action([
          repeat(150, [
            fire(direction(4, 'sequence'), speed(2 + 26), bullet()),
            actionRef('add3'),
            wait(4),
          ]),
          wait(60 - 1 * 30)
        ]),
        top2: action([
          repeat(150, [
            fire(direction(-4, 'sequence'), speed(1 + 26), bullet()),
            actionRef('add3'),
            wait(4),
          ]),
          wait(60 - 1* 30),
        ])
      });

    
      this.runner = danmaku.createRunner(bulletConfig);
      
    },

});



