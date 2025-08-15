phina.globalize();

var SCREEN_WIDTH    = 920;
var SCREEN_HEIGHT   = 1280;
var Group;
var ObjectGroup;
var P_BulletGroup;
var E_BulletGroup;
var EffectGroup;

var BULLET_POINT = 20;
var DANMAKU_POINT = 10;


var GAMEMAIN;

var ASSETS = {
  image: {
    'OK':'img/OKButton.png',
  
    'Setumei1':'img/setumei_1.png',
    'Setumei2':'img/setumei_2.png',
    'Setumei3':'img/setumei_3.png',
    
    'cachacacha':'img/logo.png',
    'Retry':'img/Retry.png',
    'Reload':'img/reload.png',
    'TitleLogo':'img/TitleLogo.png',
    'Tweet':'img/Tweet.png',
    'Back':'img/Back.png',
    'utyo':'img/utyo.png'
    
  },

  sound: {

  },

  font:{
    'e_bullet': './font/FAMania2.6.ttf',
    'p_bullet': './font/misaki_gothic.ttf',
    
  },
};

phina.main(function() {
  var app = GameApp({
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    assets: ASSETS,
  });
  app.replaceScene(SceneSequence());
  app.run();
});

// SceneSequenceクラス
phina.define("SceneSequence", {
  superClass: "phina.game.ManagerScene",

  // 初期化
  init: function() {
    this.superInit({
      scenes: [

        {
          label: "Loading", // ラベル。参照用
          className: "LoadingScene", // シーンAのクラス名
          nextLabel:"Title",
        },

        {
          label: "Title", // ラベル。参照用
          className: "TitleScene", // シーンAのクラス名
          nextLabel:"Tutorial",
        },

        {
          label: "Tutorial", // ラベル。参照用
          className: "TutorialScene", // シーンAのクラス名
          nextLabel:"Main",
        },

        {
          label: "Main",
          className: "MainScene",
        },

        {
          label: "Result",
          className: "ResultScene",
        }

      ]
    });
  }
});

phina.define("LoadingScene", {
  superClass: "phina.game.LoadingScene",

  init: function(params) {
    this.superInit({
      assets: ASSETS,
      exitType: "auto",

    });

  }

});

phina.define('ResultScene', {
  superClass: 'DisplayScene',

  init: function() {
    this.superInit();
  },
});
