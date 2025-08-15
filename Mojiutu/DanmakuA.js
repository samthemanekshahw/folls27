phina.define("DanmakuA", {
    superClass: "DisplayElement",
    init: function(X,Y,VX,VY) {
      this.superInit();

      this.x = X;
      this.y = Y;
      this.runner =  null;

      this.vx = VX;
      this.vy = VY;

      // bulletmlエンジンに対する設定
      var bulletConfig = {
        // 敵が狙うターゲット
        target: GAMEMAIN.player,        
        // 弾が発射された時に呼ばれる関数
        createNewBullet: function(runner) {
          // シーンのfireBulletイベントを発火する
          this.flare("fireBullet", { runner: runner });
        }.bind(GAMEMAIN),
      };

      var xmlAsset = AssetManager.get("xml", "attackPattern");


      bulletml.dsl();
      var danmaku = new bulletml.Root({
        top: action([
          repeat(400, [
             fire(direction(13, 'sequence'), speed(10, 'relative'), bullet()),
             wait(1),
          ]),
        ]),
      });

      var danmaku2 = new bulletml.Root({
        top: action([
          repeat(11, [
            repeat(40, [
              fire(direction(9, 'sequence'), speed(11), bullet()),
            ]),
            wait(30), //※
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


      var danmaku3 = new bulletml.Root({
        top: action([
          repeat(200, [
            fire(direction('$rand * 360', 'sequence'), speed('$rand * 10', 'relative'), bullet(actionRef('van'))),
            fire(direction('$rand * 360', 'sequence'), speed('$rand * 10', 'relative'), bullet(actionRef('van'))),
            wait(3),
          ]),
          wait(500),
        ]),
        van: action([
          wait(200),
          vanish(),
        ])
      });

      var danmaku4 = new bulletml.Root({
        add: action([
          action([
            fire(direction('150+ $rand * 70', 'aim'), speed(0, 'sequence'), bullet()),
            vanish(),
          ]),
        ]),
        top1: action([
          repeat(100, [
            actionRef('add'),
            actionRef('radiation'),
            wait(4),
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


      var danmaku5 = new bulletml.Root({
        top: action([
          repeat(50, [
            fire(direction(90, 'absolute'), speed(5, 'absolute'), bullet(actionRef('circle'))),
            wait(10),
            fire(direction(270, 'absolute'), speed(5, 'absolute'), bullet(actionRef('circle'))),
            wait(1),
          ])
        ]),
        circle: action([
          wait('$rand * 50'),
          changeSpeed(speed(0), 32),
          wait(1),
          repeat(30, [
            fire(direction(12, 'sequence'), speed(11, 'relative'), bullet(actionRef('move'))),
          ]),
          vanish()
        ]),
        move: action([
          wait(7),
          changeSpeed(speed(0), 1),
          wait(1),
          wait(20),
          changeSpeed(speed(10), 1),
          wait(1),
          changeDirection(direction(180, 'absolute'), 1),
        ])
      });

      var danmaku6 = new bulletml.Root({
        add3: action([
          repeat(3, [
            action([
              fire(direction(90, 'sequence'), speed(0, 'sequence'), bullet())  
            ]),
          ]),
        ]),
        top1: action([
          repeat(150, [
            fire(direction(4, 'sequence'), speed(1 + 11), bullet()),
            actionRef('add3'),
            wait(2),
          ]),
          wait(60 - 1 * 30)
        ]),
        top2: action([
          repeat(150, [
            fire(direction(-5, 'sequence'), speed(1 + 11), bullet()),
            actionRef('add3'),
            wait(2),
          ]),
          wait(60 - 1* 30),
        ])
      });


      var danmaku7 = new bulletml.Root({
        top1: action([
          repeat(50, [
            repeat(15, [
              actionRef('add'),
              fire(direction(110, 'sequence'), speed(22), bullet()),
            ]),
            wait(22),
          ])
        ]),
        top2: action([
          repeat(10, [
            fire(direction(0, 'aim'), speed(4), bullet()),
            fire(direction(0, 'aim'), speed(8), bullet()),
            fire(direction(0, 'aim'), speed(12), bullet()),
            fire(direction(0, 'aim'), speed(16), bullet()),
            wait(100),
          ]),
        ]),
        add: action([
          fire(direction('$rand * 360', 'sequence'), speed(0, 'sequence'), bullet()),
        ])
      });
      this.runner = danmaku.createRunner(bulletConfig);


      //this.runner = bulletml.buildXML(xmlAsset.data).createRunner(bulletConfig);



    },

    update: function() {

      this.x += this.vx;
      this.y += this.vy;
      
      if (this.runner) {
        this.runner.x = this.x;
        this.runner.y = this.y;
        this.runner.update();
      }else{
        this.vx = 100;
      }
    },

});



