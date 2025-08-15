phina.define("Player", {
    superClass: "DisplayElement",
    init: function(X,Y) {
      this.superInit();

        this.x = 500;
        this.y = 590;

        this.vx = 0;
        this.vy = 0;
        this.g  = 0;

        this.width = 22;
        this.height = 22;

        this.MoveMode = "Normal"

        this.scaleX = 1;
        this.scaleY = 1;

        this.setBoundingType("rect");
        this.color = "hsla(133, 100%, 50%, 1)";
        this.ColisionFLG = false;

        //コリジョン
        this.colision = RectangleShape().addChildTo(this);
        this.colision.width = this.width;
        this.colision.height = this.height;
        this.colision.alpha = 0; //コリジョン可視化 = 1
        this.colision.stroke = 'red';  
        
        this.colision.fill = '';  
        
        

        this.HitFLG = false;

        var l = 1;
        
        /*
        for(var i=0; i<l; i++){
          r += c[Math.floor(Math.random()*cl)];
        }
        */
        this.timer = 0;
        this.ShotTime = 2;

        this.ShotFLG = false;

        this.MoveMode = "wait";

      },

      update: function(app) {


        var p = app.pointer;


        switch (this.MoveMode) {
          case "Shot":

            if (p.getPointing()) {
      //        this.position.add(p.deltaPosition.mul(1.7));
              this.x = p.x;
              this.y = p.y;
            }

            if(this.timer > this.ShotTime){
              var pb = P_Bullet(this.x,this.y).addChildTo(P_BulletGroup);        
              this.timer = 0; 
            }  

            this.HitCheck();

          break;




          case "Hit":


          break;

          case "Wait":

          break;

        }

        this.timer++;            
        


    },

    ShotStart: function(){
      this.MoveMode = "Shot";                
      this.colision.alpha = 1; //コリジョン可視化 = 1
      
    },

    ShotEnd: function(){
      this.MoveMode = "Wait";                
      this.colision.alpha = 0; //コリジョン可視化 = 1
      
    },

    HitCheck: function(){
      //当たり判定
      var eg = E_BulletGroup.children;
      var self = this;
      eg.each(function(Object) {
        if(self.hitTestElement(Object)){

          switch (Object.tag) {
            case "Enemy":

              var scale = 4;
              GAMEMAIN.Score.MissScore();
              var shape = CircleShape().addChildTo(EffectGroup);
              shape.x = self.x;
              shape.y = self.y;
              
              // 位置を指定
              shape.fill = '';
              shape.stroke = 'red';
              shape.strokeWidth = 2 * scale;
              shape.radius  = 180;
              shape.tweener
              .clear()
              .to({alpha:1,scaleX:scale,scaleY:scale},300,"easeOutCubic")
              .to({alpha:1,scaleX:0,scaleY:0},500,"easeInCubic")
              .call(function(){
                //self.MoveMode = "Shot";                
                shape.remove();
              })
        
              //コリジョン
              /*
              var flash = RectangleShape().addChildTo(EffectGroup);
              flash.x = SCREEN_WIDTH / 2;
              flash.y = self.y;
              flash.width = SCREEN_WIDTH * 2;
              flash.height = 100;
              flash.alpha = 1; //コリジョン可視化 = 1
              flash.stroke = 'red';  
              flash.fill = 'red';  
              flash.tweener
              .clear()
              .wait(100)
              .to({alpha:1,scaleX:scale,scaleY:0},500,"easeOutCubic")              
              .call(function(){
                flash.remove();

              })
              */

              self.timer = -10;
              GAMEMAIN.ResetCombo();
              Object.remove();

              break;
          }
        }
      });

    },


});

