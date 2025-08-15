// 敵弾クラス
phina.define("Danmaku_Bullet", {
  superClass: "DisplayElement",
  init: function(runner,CHARA) {
    this.superInit({ radius: 10 });
    this.runner = runner;
    
    this.width = 50;
    this.height = 50;

    // 初期位置セット
    this.x = runner.x;
    this.y = runner.y;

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
    var margin = 50;

  },

  update: function() {
    
    if(!this.HitFLG){
      this.runner.update();
      this.x = this.runner.x;
      this.y = this.runner.y;
    }else{
      this.x += this.vx;
      this.y += this.vy;
      this.rotation += this.r
      
    }
    var margin = 30;
    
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
    GAMEMAIN.Score.AddScore(10);


  },



});