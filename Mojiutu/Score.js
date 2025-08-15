phina.define("Score", {
    superClass: "DisplayElement",
    init: function(X,Y) {
      this.superInit();

        this.x =200;
        this.y = 30;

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

        this.Score = 0;

        this.ScoreLabel = Label(("00000000" + this.Score).substr(-9)).addChildTo(this);
        this.ScoreLabel.fill = 'blue'; // 色を変更
                this.ScoreLabel.fill = 'blue'; // 色を変更

        this.ScoreLabel.strokeWidth = 8;
        this.ScoreLabel.fontSize = 42; // フォントサイズを変更
        this.ScoreLabel.fontFamily = 'e_bullet';

        
        this.addScore = Label('').addChildTo(this);
        this.MissScoreLabel = Label('').addChildTo(this);
        
        

      },

      update: function(app) {
        var p = app.pointer;
        
    
      },

      AddScore:function(point){


        point = point * Math.round(1 + (GAMEMAIN.Combo / 10));

        this.Score += point;

        //var addScore = Label("+" + ("        " + point).substr(-9)).addChildTo(this);
        this.addScore.text =  ("+" + point);
        
        this.addScore.x = 120;
        this.addScore.y = 10;
        
        this.addScore.fill = 'limegreen'; // 色を変更
        this.addScore.strokeWidth = 8;
        this.addScore.fontSize = 45; // フォントサイズを変更
        
        if(point >= 100){
          this.addScore.fontSize = 55; // フォントサイズを変更
        }
        if(point >= 1000){
          this.addScore.fontSize = 65; // フォントサイズを変更          
        }
        this.addScore.fontFamily = 'e_bullet';

        var self = this;
        this.addScore.tweener
        .clear()
        .to({y:70},300,"easeOutCubic")
        .wait(100)
        .call(function(){
          self.addScore.text = ''; // 色を変更
          
        })

        this.ScoreLabel.text = ("00000000" + this.Score).substr(-9)

      },

      MissScore:function(){

        var point = Math.floor(this.Score / 10);
        
        

      
        this.Score -= point;

        if(this.Score < 0){
          this.Score = 0;
        }

        //var addScore = Label("+" + ("        " + point).substr(-9)).addChildTo(this);
        
        this.MissScoreLabel.text = "-" + point;
        

        this.MissScoreLabel.x = 95;
        this.MissScoreLabel.y = 10;
        
        this.MissScoreLabel.fill = 'red'; // 色を変更
        this.MissScoreLabel.strokeWidth = 8;
        this.MissScoreLabel.fontSize = 65; // フォントサイズを変更
        this.MissScoreLabel.fontFamily = 'e_bullet';

        var self = this;
        this.MissScoreLabel.tweener
        .clear()
        .to({y:70},500,"easeOutCubic")
        .wait(100)
        .call(function(){
          self.MissScoreLabel.text = "";
          
        })

        this.ScoreLabel.text = ("00000000" + this.Score).substr(-9)


      },

});

