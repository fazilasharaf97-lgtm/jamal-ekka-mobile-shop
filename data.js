var APP_DATA = {
  "scenes": [
    {
      "id": "0-scene-1",
      "name": "Scene 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.13518982099006038,
          "pitch": 0.16844893081817425,
          "rotation": 1.5707963267948966,
          "target": "1-scene-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-scene-2",
      "name": "Scene 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -3.008111120723262,
          "pitch": 0.12613615652247923,
          "rotation": 3.141592653589793,
          "target": "0-scene-1"
        },
        {
          "yaw": -0.5108114475784404,
          "pitch": 0.10167716220370693,
          "rotation": 3.9269908169872414,
          "target": "2-scene-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-scene-3",
      "name": "Scene 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.7980919981445407,
          "pitch": 0.11139264388336478,
          "rotation": 3.9269908169872414,
          "target": "1-scene-2"
        },
        {
          "yaw": 2.7539831912426456,
          "pitch": 0.3208467068246712,
          "rotation": 7.853981633974483,
          "target": "3-scene-4"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-scene-4",
      "name": "Scene 4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.7953216932962093,
          "pitch": 0.058748327855589366,
          "rotation": 3.141592653589793,
          "target": "1-scene-2"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "mobile shop",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
