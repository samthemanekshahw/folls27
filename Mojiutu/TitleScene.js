phina.define('TitleScene', {
  superClass: 'DisplayScene',

  init: function() {
    this.superInit({
      width: SCREEN_WIDTH,
      height: SCREEN_HEIGHT,
    });
    this.backgroundColor = '#FFFFFF';
/*
    var back = Sprite('TitleBack').addChildTo(this);
    back.setSize(SCREEN_WIDTH,SCREEN_HEIGHT);
    back.setPosition(this.gridX.center(),this.gridY.center());

    this.titlelogo = Sprite('TitleLogo').addChildTo(this);
    this.titlelogo.setSize(1200,600);
    this.titlelogo.setPosition(this.gridX.center(0),this.gridY.center(-3));

    this.titlelogo.scaleX = 0.6;
    this.titlelogo.scaleY = 0.6;

    this.titlelogo.tweener
      .clear()
      .by({y:-10}, 2000)
      .by({y:+10}, 2000)
      .setLoop(true);

      // ラベルを表示
      this.startlabel = Label('タッチではじめる').addChildTo(this);
      this.startlabel.setPosition(this.gridX.center(0),this.gridY.center(6.3));
      this.startlabel.fill = 'brack'; // 色を変更
      this.startlabel.strokeWidth = 8;
      this.startlabel.fontSize = 64; // フォントサイズを変更
      this.startlabel.tweener
        .clear()
        .to({alpha:1,scaleX:1,scaleY:1}, 700,"easeOutSine")
        .wait(400)
        .to({alpha:0,scaleX:0.8,scaleY:0.8}, 700,"easeInSine")
        .setLoop(true);

    */

    var label = Label("くたばれ!!!").addChildTo(this);
    label.setPosition(this.gridX.center(0),this.gridY.center(-6.3));
    label.fill = 'red'; // 色を変更
    label.strokeWidth = 8;
    label.fontSize = 94; // フォントサイズを変更
    label.fontFamily = 'e_bullet';

    var label2 = Label("アルファベット").addChildTo(this);
    label2.setPosition(this.gridX.center(0),this.gridY.center(-4.3));
    label2.fill = 'red'; // 色を変更
    label2.strokeWidth = 8;
    label2.fontSize = 114; // フォントサイズを変更
    label2.fontFamily = 'p_bullet';


    var label3 = Label("あ").addChildTo(this);
    label3.setPosition(this.gridX.center(-0.5),this.gridY.center());
    label3.fill = 'brack'; // 色を変更
    label3.strokeWidth = 8;
    label3.fontSize = 84; // フォントサイズを変更
    label3.fontFamily = 'p_bullet';
    label3.tweener
    .clear()
    .by({x:-250,scaleX:-0.5,scaleY:-0.5}, 300,"easeOutSine")
    .by({x:250,scaleX:0.5,scaleY:0.5}, 300,"easeInSine")
    .setLoop(true);


    var label3 = Label("A").addChildTo(this);
    label3.setPosition(this.gridX.center(0.5),this.gridY.center());
    label3.fill = 'brack'; // 色を変更
    label3.strokeWidth = 8;
    label3.fontSize = 84; // フォントサイズを変更
    label3.fontFamily = 'e_bullet';
    label3.tweener
    .clear()
    .by({x:250,scaleX:-0.7,scaleY:-0.7}, 300,"easeOutSine")
    .by({x:-250,scaleX:0.7,scaleY:0.7}, 300,"easeInSine")
    .setLoop(true);



    var label4 = Label("すたーと").addChildTo(this);
    label4.setPosition(this.gridX.center(0),this.gridY.center(5.3));
    label4.fill = 'blue'; // 色を変更
    label4.strokeWidth = 8;
    label4.fontSize = 64; // フォントサイズを変更
    label4.fontFamily = 'e_bullet';


    this.StartFLG = false;

    this.flg = false;
  },

  update: function(app){

  },

  onpointend: function(){

    if(!this.StartFLG){
      this.Start();
      this.StartFLG = true;

      //Debug
      //this.exit();
      //
    }
  },

  Start: function(){
    this.exit();
  },

});
