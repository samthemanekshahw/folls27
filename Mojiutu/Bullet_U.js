// 敵弾クラス
phina.define("Bullet_U", {
  superClass: "DisplayElement",
  init: function(X,Y,VX,VY,CHARA) {
    this.superInit({ radius: 10 });
    
    this.width = 50;
    this.height = 50;

    // 初期位置セット
    this.x = X;
    this.y = Y;
    this.vx = VX;
    this.vy = VY;

    // ラベルを表示
    this.label = Label(CHARA).addChildTo(this);
    this.label.fill = 'brack'; // 色を変更
    this.label.fill = GAMEMAIN.SetColor(CHARA); // 色を変更
    
    this.label.strokeWidth = 8;
    this.label.fontSize = 64; // フォントサイズを変更
    this.label.fontFamily = 'e_bullet';
    
    this.colision = RectangleShape().addChildTo(this);
    this.colision.width = this.width;
    this.colision.height = this.height;
    this.colision.alpha = 0; //コリジョン可視化 = 1

    this.tag = "Enemy";


    this.r = 0;

    this.HitFLG = false;

    this.timer = 0;
    this.speed = 20;
  },

  update: function() {
    
    if(!this.HitFLG){
        if(this.timer == 0){
          this.Kaitenspeed  = this.speed / 100;
          this.CircleSize = 170;

          this.CircleCenter_x = this.x;
          this.CircleCenter_y = this.CircleSize  + this.y;
      }

      this.timer++;
//      this.CircleCenter_y += (this.speed / 10) + 5;
      this.CircleCenter_x += (this.speed / 10) + 5;
      
      this.x = Math.sin(this.timer * this.Kaitenspeed) * this.CircleSize + this.CircleCenter_x;
      this.y = -Math.cos(this.timer * this.Kaitenspeed) * this.CircleSize + this.CircleCenter_y;

      
    }else{
      this.x += this.vx;
      this.y += this.vy;
      this.rotation += this.r
      
    }

    var margin = 50;
    if (this.x < -margin || SCREEN_WIDTH + margin < this.x || this.y < -margin || SCREEN_HEIGHT + margin < this.y) {
      this.remove();
    }


  },

  Hit: function(){
    //this.remove(); 

    this.vx = -40;
    this.vy = -40;
    this.r = 30;
    this.HitFLG = true;
    this.label.fill = 'red'; 


    this.tweener
    .clear()
    .to({alpha:1,scaleX:1.5,scaleY:1.5}, 400,"easeOutSine")

    GAMEMAIN.AddCombo();
    GAMEMAIN.Score.AddScore(BULLET_POINT);


  },




});