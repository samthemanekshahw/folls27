phina.define("P_Bullet", {
    superClass: "DisplayElement",
    init: function(X,Y) {
      this.superInit();

      this.x = X;
      this.y = Y;

      this.width = 50;
      this.height = 50;
      
      // 生成する文字列に含める文字セット
      var c = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん";
      
      var cl = c.length;
      var r = "";
      r = c[Math.floor(Math.random()*cl)];

      // ラベルを表示
      this.label = Label(r).addChildTo(this);
      this.label.fill = '#ff4500'; // 色を変更
      this.label.fill = '#000000'; // 色を変更
      
      this.label.strokeWidth = 8;
      this.label.fontSize = 64; // フォントサイズを変更
      this.label.fontFamily = 'p_bullet';
      

      this.colision = RectangleShape().addChildTo(this);
      this.colision.width = this.width;
      this.colision.height = this.height;
      this.colision.alpha = 0; //コリジョン可視化 = 1


      this.vy = -70;

      this.HitFLG = false;

    },

    update: function(app) {

      this.y += this.vy;

      if (this.x < 0 || SCREEN_WIDTH < this.x || this.y < 0 || SCREEN_HEIGHT < this.y) {
        this.remove();
      }

      if(!this.HitFLG){
        this.HitCheck();        
      }


    },


    HitCheck: function(){
      //当たり判定
      var eg = E_BulletGroup.children;
      var self = this;
      eg.each(function(Object) {
        if(self.hitTestElement(Object)){

          if(!self.HitFLG){

            switch (Object.tag) {
              case "Enemy":
                self.HitFLG = true;
              
                self.scaleX = 1;
                self.scaleY = 1;
                
                self.tweener
                  .clear()
                  .by({x:144,y:-144,scaleX:1,scaleY:1,rotation:30}, 200,"easeOutSine")       
                  .by({x:100,y:-100,scaleX:-2,scaleY:-2}, 150)
                  
                  //.to({alpha:1,scaleX:0,scaleY:0}, 500,"easeOutSine")
                  //.to({alpha:0}, 100,"easeOutSine")
  
                  .wait(100)
                  .call(function(){
                    self.remove();
                  })
  
  
  
  
                self.vy = 0;
  
                //self.label.fill = '#ff4500'; // 色を変更
                Object.Hit();
  
                break;
            }
  
          }
        }
      });


    },



});
