phina.define("MainScene", {
  superClass: "DisplayScene",
  init: function() {
    this.superInit({
      width: SCREEN_WIDTH,
      height: SCREEN_HEIGHT,

    });
    GAMEMAIN = this;

    /*
    this.enemy = DanmakuA(this.gridX.span(0),this.gridY.span(2),5,0).addChildTo(this);
    this.enemy2 = DanmakuA(this.gridX.span(12),this.gridY.span(14),-5,0).addChildTo(this);
    */
    
    this.player = Player().addChildTo(this);
    E_BulletGroup = DisplayElement().addChildTo(this);
    P_BulletGroup = DisplayElement().addChildTo(this);
    EffectGroup = DisplayElement().addChildTo(this);

    this.Score = Score().addChildTo(this);
    


    this.ComboLabel = Label('').addChildTo(this);
    this.ComboLabel.fill = '#666666'; // 色を変更
    this.ComboLabel.strokeWidth = 8;
    this.ComboLabel.fontSize = 62; // フォントサイズを変更
    this.ComboLabel.fontFamily = 'e_bullet';
    this.ComboLabel.alpha = 0.5;
    
    this.ComboLabel.setPosition(this.gridX.center(4),this.gridY.center(-6));


    this.Combo = 0;


    this.timerlog = Label('').addChildTo(this);
    this.timerlog.fill = '#111111'; // 色を変更
    this.timerlog.strokeWidth = 8;
    this.timerlog.fontSize = 62; // フォントサイズを変更
    this.timerlog.alpha = 0;
    this.timerlog.setPosition(this.gridX.center(4),this.gridY.center(6));


    var startlabel = Label("はじめぃっ！").addChildTo(this);
    startlabel.setPosition(this.gridX.center(0),this.gridY.center());
    startlabel.fill = 'brack'; // 色を変更
    startlabel.strokeWidth = 8;
    startlabel.fontSize = 84; // フォントサイズを変更
    startlabel.fontFamily = 'e_bullet';
    startlabel.scaleX = 0;
    startlabel.tweener
    .clear()
    .to({scaleX:1},500,"easeOutCubic")
    .wait(200)
    .to({scaleY:0},200,"easeOutCubic")    
    .call(function(){
      startlabel.remove();
    })



    // fireBulletイベントのハンドラ
    this.on("fireBullet", function(e) {
      // 弾オブジェクトを生成してシーンに追加
      Danmaku_Bullet(e.runner,e.CHARA).addChildTo(E_BulletGroup);
    });


    // 攻撃パターンアセット
    var xmlAsset = AssetManager.get("xml", "attackPattern");
    // 敵のrunnerプロパティに攻撃パターンをセット


    this.GameTimer = -40;
    this.NextWave = 30;

//    this.GameTimer = 1100;    //debug
    

    this.ComboTimer = 0;
    this.ComboRemit = 60;
    this.GameOverFLG = false;
  },

  update: function(app) {
    this.WaveCreate();

    if(this.Combo > 0){
      this.ComboTimer++;
      if(this.ComboTimer > this.ComboRemit){
        this.ResetCombo();
      }
    }
  },
    
  AddCombo:function(){
    this.Combo++;
    this.ComboTimer = 0;        
    if(this.Combo > 1){
      this.ComboLabel.text = this.Combo + "ひっと";
    }
  },

  ResetCombo:function(){
    this.Combo = 0;
    this.ComboTimer = 0;    
    this.ComboLabel.text = "";
    

  },

  GameOver:function(){




    this.player.ShotEnd();              
    this.GameOverFLG = true;

    var self = this;
    

    var endlabel = Label("そこまでっ！").addChildTo(this);
    endlabel.setPosition(this.gridX.center(0),this.gridY.center());
    endlabel.fill = 'brack'; // 色を変更
    endlabel.strokeWidth = 8;
    endlabel.fontSize = 84; // フォントサイズを変更
    endlabel.fontFamily = 'e_bullet';
    endlabel.scaleX = 0;
    endlabel.tweener
    .clear()
    .to({scaleX:1},500,"easeOutCubic")
    .wait(200)
    .to({scaleY:0},200,"easeOutCubic")    
    .call(function(){
      endlabel.remove();
      var result = Result().addChildTo(self);
      
    })


  },

  onpointstart: function(){
    if(!this.GameOverFLG){      
      this.player.ShotStart();
    }
  },
    
  onpointend: function(){
    if(!this.GameOverFLG){
      this.player.ShotEnd();          
    }
  },

  SetColor :function(chara){
  
    var color = 'black';

    switch (chara) {
      case 'A':
        color = '#09A8FA'; // 色を変更
        
        break;
      case 'B':
        color = '#FF008E'; // 色を変更
      
        break;

      case 'C':
        color = '#FFBC2C'; // 色を変更
      
        break;

      case 'D':
        color = '#626EEF'; // 色を変更
      
        break;

      case 'F':
        color = '#E16428'; // 色を変更
    
      break;
      case 'H':
        color = '#CA82F8'; // 色を変更
      
        break;

      case 'U':
        color = '#588C73'; // 色を変更
      
        break;
      
      case 'G':
      color = '#388E3C'; // 色を変更
    
      break;
     
      case 'S':
      color = '#E23E57'; // 色を変更
      break;    

      case 'M':
      color = '#65799B'; // 色を変更
    
      break;



      case 'Q':
      color = '#C327AB'; // 色を変更
      break;    


      case 'X':
      color = '#208DC3'; // 色を変更
      break;    

      case 'Y':
      color = '#EFE94B'; // 色を変更
      break;    

      case 'Z':
      color = '#FC345C'; // 色を変更
      break;    


      default:

      
        break;
    }

    return color;
  },



  WaveCreate: function(){


//    this.timerlog.text = "timer:"+this.GameTimer;
    
    if(this.GameTimer == 0){
      WaveA(this.gridX.center(-3)).addChildTo(this);     
    
      
    }
    if(this.GameTimer == 40){
      WaveA(this.gridX.center(3)).addChildTo(this);   
      
    }
    if(this.GameTimer == 80){
      WaveA(this.gridX.center()).addChildTo(this);     
      
      
    }
    if(this.GameTimer == 100){
      WaveA(this.gridX.center(-4)).addChildTo(this);            
    }
    if(this.GameTimer == 120){
      WaveA(this.gridX.center(4)).addChildTo(this);            
    }
    if(this.GameTimer == 190){
      WaveB().addChildTo(this);            
    }
    if(this.GameTimer == 200){
      WaveB().addChildTo(this);            
    }
    if(this.GameTimer == 210){
      WaveB().addChildTo(this);            
    }
    if(this.GameTimer == 210){
      WaveA(this.gridX.center()).addChildTo(this);            
    }
    if(this.GameTimer == 260){
      WaveD().addChildTo(this);     
    }
    if(this.GameTimer == 280){
      WaveF().addChildTo(this);     
    }
    if(this.GameTimer == 300){
      WaveD().addChildTo(this);    
      WaveA(this.gridX.center(4)).addChildTo(this);            
      
    }
    if(this.GameTimer == 320){
      WaveF().addChildTo(this);     
      WaveA(this.gridX.center(-4)).addChildTo(this);            
      
    }
    if(this.GameTimer == 340){
      WaveD().addChildTo(this);          
    }
    if(this.GameTimer == 360){
      WaveF().addChildTo(this);     
    }
    if(this.GameTimer == 400){
      WaveC(this.gridX.center()).addChildTo(this);      
      
    }
    if(this.GameTimer == 440){
      WaveC(this.gridX.center(4)).addChildTo(this);     
      WaveC(this.gridX.center(-4)).addChildTo(this);     
      
    }
    if(this.GameTimer == 460){
      WaveA(this.gridX.center()).addChildTo(this);     
  
    }



    if(this.GameTimer == 520){
      WaveB().addChildTo(this);          
    }
    if(this.GameTimer == 530){
      WaveB().addChildTo(this);          
    }
    if(this.GameTimer == 540){

    }
    if(this.GameTimer == 550){
      WaveD().addChildTo(this);        
      WaveB().addChildTo(this);    
      
    }
    if(this.GameTimer == 560){
      WaveB().addChildTo(this);    
      WaveF().addChildTo(this);                
    }
    if(this.GameTimer == 570){
      WaveD().addChildTo(this);                
    }
    if(this.GameTimer == 640){
      
      WaveD().addChildTo(this);                
    }
    if(this.GameTimer == 650){
      WaveD().addChildTo(this);                
      
    }
    if(this.GameTimer == 660){
      WaveD().addChildTo(this);    
      WaveA(this.gridX.center(2)).addChildTo(this);     
      WaveF().addChildTo(this);                
      
    }
    if(this.GameTimer == 670){
      WaveD().addChildTo(this);         
      WaveA(this.gridX.center(-2)).addChildTo(this);                        
      
    }
    if(this.GameTimer == 680){
      WaveD().addChildTo(this); 
      WaveA(this.gridX.center(5)).addChildTo(this);                        
      
    }
    if(this.GameTimer == 690){
      WaveD().addChildTo(this);    
      WaveA(this.gridX.center(-5)).addChildTo(this);                              
      
    }
    if(this.GameTimer == 700){
      WaveD().addChildTo(this);
      WaveA(this.gridX.center()).addChildTo(this);    
      WaveF().addChildTo(this);                
      
    }
    if(this.GameTimer == 710){
      WaveD().addChildTo(this);                
    }
    if(this.GameTimer == 720){
      WaveD().addChildTo(this);                
    }
    if(this.GameTimer == 730){
      WaveD().addChildTo(this);                
    }
    if(this.GameTimer == 740){
      WaveD().addChildTo(this);                
    }
    if(this.GameTimer == 770){
      DanmakuG(this.gridX.center(),this.gridY.center(-9),0,0).addChildTo(this);                
      
    }

    if(this.GameTimer == 830){
      WaveH().addChildTo(this);    
      
    }
      

    if(this.GameTimer == 870){


      WaveC(this.gridX.center(-4)).addChildTo(this);     
      WaveC(this.gridX.center(4)).addChildTo(this);     
      
      
    }


    if(this.GameTimer == 900){
      WaveH().addChildTo(this);          
      
      
    }
    if(this.GameTimer == 1100){
      DanmakuM(this.gridX.center(7),this.gridY.center(-9),0,0).addChildTo(this);                
      DanmakuS(this.gridX.center(-7),this.gridY.center(-9),0,0).addChildTo(this);                
      
    }
    if(this.GameTimer == 1550){
      WaveH().addChildTo(this);                
      WaveC(this.gridX.center(-4)).addChildTo(this);     
      WaveC(this.gridX.center(4)).addChildTo(this);     
      WaveF().addChildTo(this);                
      
      
    }
    if(this.GameTimer == 1620){
      WaveB().addChildTo(this);   
      WaveD().addChildTo(this);                
      
    }




    if(this.GameTimer == 1700){
      WaveA(this.gridX.center(5)).addChildTo(this);             
      
    }
    if(this.GameTimer == 1730){
      WaveA(this.gridX.center(-3)).addChildTo(this);      
      
    }
    if(this.GameTimer == 1740){
      WaveA(this.gridX.center(2)).addChildTo(this);         
      
    }
    if(this.GameTimer == 1760){
      WaveA(this.gridX.center(-4)).addChildTo(this);   
      WaveH().addChildTo(this);                      
      
    }
    if(this.GameTimer == 1780){
      WaveA(this.gridX.center(5)).addChildTo(this);                        
    }
    if(this.GameTimer == 1800){
      WaveA(this.gridX.center(-1)).addChildTo(this);         
      
    }

    if(this.GameTimer == 1830){
    }
    if(this.GameTimer == 1860){
      
      WaveA(this.gridX.center(-3)).addChildTo(this);                        
    }
    if(this.GameTimer == 1880){
      WaveH().addChildTo(this);                      
      
      WaveA(this.gridX.center(2)).addChildTo(this);                        
    }
    if(this.GameTimer == 1900){
      WaveA(this.gridX.center(-4)).addChildTo(this);                        
    }
    if(this.GameTimer == 1920){
      WaveA(this.gridX.center(5)).addChildTo(this);                        
    }
    if(this.GameTimer == 1940){
      WaveA(this.gridX.center(1)).addChildTo(this);                        
    }

    if(this.GameTimer == 2000){
      DanmakuQ(this.gridX.center(-9),this.gridY.center(-7),2,0).addChildTo(this);                
      DanmakuQ(this.gridX.center(9),this.gridY.center(8),-2,0).addChildTo(this);                
      
    }
    if(this.GameTimer == 2200){
      WaveD().addChildTo(this);                
      
    }
    if(this.GameTimer == 2250){
      
    }
    if(this.GameTimer == 2300){
      WaveF().addChildTo(this);                
      
    }
    if(this.GameTimer == 2350){
      
    }
    if(this.GameTimer == 2600){
      WaveU(this.gridX.center(-8),this.gridY.center(-5)).addChildTo(this);     
      WaveU(this.gridX.center(-8),this.gridY.center(3)).addChildTo(this);   
  
      WaveF().addChildTo(this);     
      
    }
    if(this.GameTimer == 2640){
      WaveF().addChildTo(this);     
      
      WaveA(this.gridX.center(3)).addChildTo(this);           
    }
    if(this.GameTimer == 2680){
      WaveU(this.gridX.center(-8),this.gridY.center(-7)).addChildTo(this);     
      WaveU(this.gridX.center(-8),this.gridY.center(3)).addChildTo(this);   

      WaveF().addChildTo(this);     
      WaveA(this.gridX.center(4)).addChildTo(this);           
      WaveA(this.gridX.center(-5)).addChildTo(this);           
      
    }

    if(this.GameTimer == 2720){
      WaveU(this.gridX.center(-8),this.gridY.center()).addChildTo(this);   

      WaveF().addChildTo(this);     
      
      WaveA(this.gridX.center()).addChildTo(this);           
      
    }
    if(this.GameTimer == 2760){
      WaveU(this.gridX.center(-8),this.gridY.center(-7)).addChildTo(this);     
      WaveU(this.gridX.center(-8),this.gridY.center(4)).addChildTo(this);   
      
      WaveA(this.gridX.center(3)).addChildTo(this);           
      WaveA(this.gridX.center(-4)).addChildTo(this); 
      
      WaveF().addChildTo(this);     
      
    }
    if(this.GameTimer == 2800){

      WaveA(this.gridX.center(-1)).addChildTo(this); 
      WaveA(this.gridX.center(5)).addChildTo(this);           
      WaveA(this.gridX.center(-6)).addChildTo(this);           
      
      WaveF().addChildTo(this);     
      
    }
    if(this.GameTimer == 2900){
      DanmakuZ(this.gridX.center(),this.gridY.center(-8),0,0).addChildTo(this);         
    }      
    if(this.GameTimer == 2950){
      DanmakuY(this.gridX.center(),this.gridY.center(8),0,0).addChildTo(this);   
      

            
    }
    if(this.GameTimer == 3000){
      DanmakuX(this.gridX.center(-8),this.gridY.center(-5),1.5,0).addChildTo(this);   
      
            
    }
    if(this.GameTimer == 3700){

      this.GameOver();
            
    }
      
      




    
    this.GameTimer++;


  },

});

