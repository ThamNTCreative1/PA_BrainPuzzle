var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i3050 = root || request.c( 'UnityEngine.JointSpring' )
  var i3051 = data
  i3050.spring = i3051[0]
  i3050.damper = i3051[1]
  i3050.targetPosition = i3051[2]
  return i3050
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i3052 = root || request.c( 'UnityEngine.JointMotor' )
  var i3053 = data
  i3052.m_TargetVelocity = i3053[0]
  i3052.m_Force = i3053[1]
  i3052.m_FreeSpin = i3053[2]
  return i3052
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i3054 = root || request.c( 'UnityEngine.JointLimits' )
  var i3055 = data
  i3054.m_Min = i3055[0]
  i3054.m_Max = i3055[1]
  i3054.m_Bounciness = i3055[2]
  i3054.m_BounceMinVelocity = i3055[3]
  i3054.m_ContactDistance = i3055[4]
  i3054.minBounce = i3055[5]
  i3054.maxBounce = i3055[6]
  return i3054
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i3056 = root || request.c( 'UnityEngine.JointDrive' )
  var i3057 = data
  i3056.m_PositionSpring = i3057[0]
  i3056.m_PositionDamper = i3057[1]
  i3056.m_MaximumForce = i3057[2]
  i3056.m_UseAcceleration = i3057[3]
  return i3056
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i3058 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i3059 = data
  i3058.m_Spring = i3059[0]
  i3058.m_Damper = i3059[1]
  return i3058
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i3060 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i3061 = data
  i3060.m_Limit = i3061[0]
  i3060.m_Bounciness = i3061[1]
  i3060.m_ContactDistance = i3061[2]
  return i3060
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i3062 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i3063 = data
  i3062.m_ExtremumSlip = i3063[0]
  i3062.m_ExtremumValue = i3063[1]
  i3062.m_AsymptoteSlip = i3063[2]
  i3062.m_AsymptoteValue = i3063[3]
  i3062.m_Stiffness = i3063[4]
  return i3062
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i3064 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i3065 = data
  i3064.m_LowerAngle = i3065[0]
  i3064.m_UpperAngle = i3065[1]
  return i3064
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i3066 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i3067 = data
  i3066.m_MotorSpeed = i3067[0]
  i3066.m_MaximumMotorTorque = i3067[1]
  return i3066
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i3068 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i3069 = data
  i3068.m_DampingRatio = i3069[0]
  i3068.m_Frequency = i3069[1]
  i3068.m_Angle = i3069[2]
  return i3068
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i3070 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i3071 = data
  i3070.m_LowerTranslation = i3071[0]
  i3070.m_UpperTranslation = i3071[1]
  return i3070
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i3072 = root || new pc.UnityMaterial()
  var i3073 = data
  i3072.name = i3073[0]
  request.r(i3073[1], i3073[2], 0, i3072, 'shader')
  i3072.renderQueue = i3073[3]
  i3072.enableInstancing = !!i3073[4]
  var i3075 = i3073[5]
  var i3074 = []
  for(var i = 0; i < i3075.length; i += 1) {
    i3074.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i3075[i + 0]) );
  }
  i3072.floatParameters = i3074
  var i3077 = i3073[6]
  var i3076 = []
  for(var i = 0; i < i3077.length; i += 1) {
    i3076.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i3077[i + 0]) );
  }
  i3072.colorParameters = i3076
  var i3079 = i3073[7]
  var i3078 = []
  for(var i = 0; i < i3079.length; i += 1) {
    i3078.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i3079[i + 0]) );
  }
  i3072.vectorParameters = i3078
  var i3081 = i3073[8]
  var i3080 = []
  for(var i = 0; i < i3081.length; i += 1) {
    i3080.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i3081[i + 0]) );
  }
  i3072.textureParameters = i3080
  var i3083 = i3073[9]
  var i3082 = []
  for(var i = 0; i < i3083.length; i += 1) {
    i3082.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i3083[i + 0]) );
  }
  i3072.materialFlags = i3082
  return i3072
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i3086 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i3087 = data
  i3086.name = i3087[0]
  i3086.value = i3087[1]
  return i3086
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i3090 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i3091 = data
  i3090.name = i3091[0]
  i3090.value = new pc.Color(i3091[1], i3091[2], i3091[3], i3091[4])
  return i3090
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i3094 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i3095 = data
  i3094.name = i3095[0]
  i3094.value = new pc.Vec4( i3095[1], i3095[2], i3095[3], i3095[4] )
  return i3094
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i3098 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i3099 = data
  i3098.name = i3099[0]
  request.r(i3099[1], i3099[2], 0, i3098, 'value')
  return i3098
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i3102 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i3103 = data
  i3102.name = i3103[0]
  i3102.enabled = !!i3103[1]
  return i3102
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i3104 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i3105 = data
  i3104.name = i3105[0]
  i3104.width = i3105[1]
  i3104.height = i3105[2]
  i3104.mipmapCount = i3105[3]
  i3104.anisoLevel = i3105[4]
  i3104.filterMode = i3105[5]
  i3104.hdr = !!i3105[6]
  i3104.format = i3105[7]
  i3104.wrapMode = i3105[8]
  i3104.alphaIsTransparency = !!i3105[9]
  i3104.alphaSource = i3105[10]
  i3104.graphicsFormat = i3105[11]
  i3104.sRGBTexture = !!i3105[12]
  i3104.desiredColorSpace = i3105[13]
  i3104.wrapU = i3105[14]
  i3104.wrapV = i3105[15]
  return i3104
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i3106 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i3107 = data
  i3106.name = i3107[0]
  i3106.halfPrecision = !!i3107[1]
  i3106.useSimplification = !!i3107[2]
  i3106.useUInt32IndexFormat = !!i3107[3]
  i3106.vertexCount = i3107[4]
  i3106.aabb = i3107[5]
  var i3109 = i3107[6]
  var i3108 = []
  for(var i = 0; i < i3109.length; i += 1) {
    i3108.push( !!i3109[i + 0] );
  }
  i3106.streams = i3108
  i3106.vertices = i3107[7]
  var i3111 = i3107[8]
  var i3110 = []
  for(var i = 0; i < i3111.length; i += 1) {
    i3110.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i3111[i + 0]) );
  }
  i3106.subMeshes = i3110
  var i3113 = i3107[9]
  var i3112 = []
  for(var i = 0; i < i3113.length; i += 16) {
    i3112.push( new pc.Mat4().setData(i3113[i + 0], i3113[i + 1], i3113[i + 2], i3113[i + 3],  i3113[i + 4], i3113[i + 5], i3113[i + 6], i3113[i + 7],  i3113[i + 8], i3113[i + 9], i3113[i + 10], i3113[i + 11],  i3113[i + 12], i3113[i + 13], i3113[i + 14], i3113[i + 15]) );
  }
  i3106.bindposes = i3112
  var i3115 = i3107[10]
  var i3114 = []
  for(var i = 0; i < i3115.length; i += 1) {
    i3114.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i3115[i + 0]) );
  }
  i3106.blendShapes = i3114
  return i3106
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i3120 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i3121 = data
  i3120.triangles = i3121[0]
  return i3120
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i3126 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i3127 = data
  i3126.name = i3127[0]
  var i3129 = i3127[1]
  var i3128 = []
  for(var i = 0; i < i3129.length; i += 1) {
    i3128.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i3129[i + 0]) );
  }
  i3126.frames = i3128
  return i3126
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i3130 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i3131 = data
  i3130.name = i3131[0]
  i3130.index = i3131[1]
  i3130.startup = !!i3131[2]
  return i3130
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i3132 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i3133 = data
  i3132.aspect = i3133[0]
  i3132.orthographic = !!i3133[1]
  i3132.orthographicSize = i3133[2]
  i3132.backgroundColor = new pc.Color(i3133[3], i3133[4], i3133[5], i3133[6])
  i3132.nearClipPlane = i3133[7]
  i3132.farClipPlane = i3133[8]
  i3132.fieldOfView = i3133[9]
  i3132.depth = i3133[10]
  i3132.clearFlags = i3133[11]
  i3132.cullingMask = i3133[12]
  i3132.rect = i3133[13]
  request.r(i3133[14], i3133[15], 0, i3132, 'targetTexture')
  i3132.usePhysicalProperties = !!i3133[16]
  i3132.focalLength = i3133[17]
  i3132.sensorSize = new pc.Vec2( i3133[18], i3133[19] )
  i3132.lensShift = new pc.Vec2( i3133[20], i3133[21] )
  i3132.gateFit = i3133[22]
  i3132.commandBufferCount = i3133[23]
  i3132.cameraType = i3133[24]
  i3132.enabled = !!i3133[25]
  return i3132
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i3134 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i3135 = data
  i3134.name = i3135[0]
  i3134.tagId = i3135[1]
  i3134.enabled = !!i3135[2]
  i3134.isStatic = !!i3135[3]
  i3134.layer = i3135[4]
  return i3134
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i3136 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i3137 = data
  i3136.pivot = new pc.Vec2( i3137[0], i3137[1] )
  i3136.anchorMin = new pc.Vec2( i3137[2], i3137[3] )
  i3136.anchorMax = new pc.Vec2( i3137[4], i3137[5] )
  i3136.sizeDelta = new pc.Vec2( i3137[6], i3137[7] )
  i3136.anchoredPosition3D = new pc.Vec3( i3137[8], i3137[9], i3137[10] )
  i3136.rotation = new pc.Quat(i3137[11], i3137[12], i3137[13], i3137[14])
  i3136.scale = new pc.Vec3( i3137[15], i3137[16], i3137[17] )
  return i3136
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i3138 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i3139 = data
  i3138.planeDistance = i3139[0]
  i3138.referencePixelsPerUnit = i3139[1]
  i3138.isFallbackOverlay = !!i3139[2]
  i3138.renderMode = i3139[3]
  i3138.renderOrder = i3139[4]
  i3138.sortingLayerName = i3139[5]
  i3138.sortingOrder = i3139[6]
  i3138.scaleFactor = i3139[7]
  request.r(i3139[8], i3139[9], 0, i3138, 'worldCamera')
  i3138.overrideSorting = !!i3139[10]
  i3138.pixelPerfect = !!i3139[11]
  i3138.targetDisplay = i3139[12]
  i3138.overridePixelPerfect = !!i3139[13]
  i3138.enabled = !!i3139[14]
  return i3138
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i3140 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i3141 = data
  i3140.m_UiScaleMode = i3141[0]
  i3140.m_ReferencePixelsPerUnit = i3141[1]
  i3140.m_ScaleFactor = i3141[2]
  i3140.m_ReferenceResolution = new pc.Vec2( i3141[3], i3141[4] )
  i3140.m_ScreenMatchMode = i3141[5]
  i3140.m_MatchWidthOrHeight = i3141[6]
  i3140.m_PhysicalUnit = i3141[7]
  i3140.m_FallbackScreenDPI = i3141[8]
  i3140.m_DefaultSpriteDPI = i3141[9]
  i3140.m_DynamicPixelsPerUnit = i3141[10]
  i3140.m_PresetInfoIsWorld = !!i3141[11]
  return i3140
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i3142 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i3143 = data
  i3142.m_IgnoreReversedGraphics = !!i3143[0]
  i3142.m_BlockingObjects = i3143[1]
  i3142.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i3143[2] )
  return i3142
}

Deserializers["Playable.GameManager"] = function (request, data, root) {
  var i3144 = root || request.c( 'Playable.GameManager' )
  var i3145 = data
  i3144.EventCountdownEndGame = request.d('System.Action', i3145[0], i3144.EventCountdownEndGame)
  i3144._totalEvent = i3145[1]
  i3144._maxEvent = i3145[2]
  i3144._endTime = i3145[3]
  request.r(i3145[4], i3145[5], 0, i3144, '_backgroundMusic')
  request.r(i3145[6], i3145[7], 0, i3144, '_backgroundTexture')
  i3144._backgroundColor = new pc.Color(i3145[8], i3145[9], i3145[10], i3145[11])
  i3144._levelColor = new pc.Color(i3145[12], i3145[13], i3145[14], i3145[15])
  i3144._titleColor = new pc.Color(i3145[16], i3145[17], i3145[18], i3145[19])
  request.r(i3145[20], i3145[21], 0, i3144, '_btnBlock')
  request.r(i3145[22], i3145[23], 0, i3144, '_background')
  request.r(i3145[24], i3145[25], 0, i3144, '_losePanel')
  request.r(i3145[26], i3145[27], 0, i3144, '_winPanel')
  var i3147 = i3145[28]
  var i3146 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.ParticleSystem')))
  for(var i = 0; i < i3147.length; i += 2) {
  request.r(i3147[i + 0], i3147[i + 1], 1, i3146, '')
  }
  i3144._vfxWin = i3146
  request.r(i3145[29], i3145[30], 0, i3144, '_progressFillImage')
  request.r(i3145[31], i3145[32], 0, i3144, '_progressText')
  i3144._progressTweenDuration = i3145[33]
  request.r(i3145[34], i3145[35], 0, i3144, '_timerFillImage')
  request.r(i3145[36], i3145[37], 0, i3144, '_timerText')
  request.r(i3145[38], i3145[39], 0, i3144, '_levelText')
  request.r(i3145[40], i3145[41], 0, i3144, '_titleText')
  i3144._timerPunchScale = i3145[42]
  request.r(i3145[43], i3145[44], 0, i3144, '_logo')
  request.r(i3145[45], i3145[46], 0, i3144, '_logo1')
  request.r(i3145[47], i3145[48], 0, i3144, '_logo2')
  return i3144
}

Deserializers["System.Action"] = function (request, data, root) {
  var i3148 = root || request.c( 'System.Action' )
  var i3149 = data
  return i3148
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i3152 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i3153 = data
  i3152.cullTransparentMesh = !!i3153[0]
  return i3152
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i3154 = root || request.c( 'UnityEngine.UI.Image' )
  var i3155 = data
  request.r(i3155[0], i3155[1], 0, i3154, 'm_Sprite')
  i3154.m_Type = i3155[2]
  i3154.m_PreserveAspect = !!i3155[3]
  i3154.m_FillCenter = !!i3155[4]
  i3154.m_FillMethod = i3155[5]
  i3154.m_FillAmount = i3155[6]
  i3154.m_FillClockwise = !!i3155[7]
  i3154.m_FillOrigin = i3155[8]
  i3154.m_UseSpriteMesh = !!i3155[9]
  i3154.m_PixelsPerUnitMultiplier = i3155[10]
  request.r(i3155[11], i3155[12], 0, i3154, 'm_Material')
  i3154.m_Maskable = !!i3155[13]
  i3154.m_Color = new pc.Color(i3155[14], i3155[15], i3155[16], i3155[17])
  i3154.m_RaycastTarget = !!i3155[18]
  i3154.m_RaycastPadding = new pc.Vec4( i3155[19], i3155[20], i3155[21], i3155[22] )
  return i3154
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i3156 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i3157 = data
  i3156.m_hasFontAssetChanged = !!i3157[0]
  request.r(i3157[1], i3157[2], 0, i3156, 'm_baseMaterial')
  i3156.m_maskOffset = new pc.Vec4( i3157[3], i3157[4], i3157[5], i3157[6] )
  i3156.m_text = i3157[7]
  i3156.m_isRightToLeft = !!i3157[8]
  request.r(i3157[9], i3157[10], 0, i3156, 'm_fontAsset')
  request.r(i3157[11], i3157[12], 0, i3156, 'm_sharedMaterial')
  var i3159 = i3157[13]
  var i3158 = []
  for(var i = 0; i < i3159.length; i += 2) {
  request.r(i3159[i + 0], i3159[i + 1], 2, i3158, '')
  }
  i3156.m_fontSharedMaterials = i3158
  request.r(i3157[14], i3157[15], 0, i3156, 'm_fontMaterial')
  var i3161 = i3157[16]
  var i3160 = []
  for(var i = 0; i < i3161.length; i += 2) {
  request.r(i3161[i + 0], i3161[i + 1], 2, i3160, '')
  }
  i3156.m_fontMaterials = i3160
  i3156.m_fontColor32 = UnityEngine.Color32.ConstructColor(i3157[17], i3157[18], i3157[19], i3157[20])
  i3156.m_fontColor = new pc.Color(i3157[21], i3157[22], i3157[23], i3157[24])
  i3156.m_enableVertexGradient = !!i3157[25]
  i3156.m_colorMode = i3157[26]
  i3156.m_fontColorGradient = request.d('TMPro.VertexGradient', i3157[27], i3156.m_fontColorGradient)
  request.r(i3157[28], i3157[29], 0, i3156, 'm_fontColorGradientPreset')
  request.r(i3157[30], i3157[31], 0, i3156, 'm_spriteAsset')
  i3156.m_tintAllSprites = !!i3157[32]
  request.r(i3157[33], i3157[34], 0, i3156, 'm_StyleSheet')
  i3156.m_TextStyleHashCode = i3157[35]
  i3156.m_overrideHtmlColors = !!i3157[36]
  i3156.m_faceColor = UnityEngine.Color32.ConstructColor(i3157[37], i3157[38], i3157[39], i3157[40])
  i3156.m_fontSize = i3157[41]
  i3156.m_fontSizeBase = i3157[42]
  i3156.m_fontWeight = i3157[43]
  i3156.m_enableAutoSizing = !!i3157[44]
  i3156.m_fontSizeMin = i3157[45]
  i3156.m_fontSizeMax = i3157[46]
  i3156.m_fontStyle = i3157[47]
  i3156.m_HorizontalAlignment = i3157[48]
  i3156.m_VerticalAlignment = i3157[49]
  i3156.m_textAlignment = i3157[50]
  i3156.m_characterSpacing = i3157[51]
  i3156.m_wordSpacing = i3157[52]
  i3156.m_lineSpacing = i3157[53]
  i3156.m_lineSpacingMax = i3157[54]
  i3156.m_paragraphSpacing = i3157[55]
  i3156.m_charWidthMaxAdj = i3157[56]
  i3156.m_TextWrappingMode = i3157[57]
  i3156.m_wordWrappingRatios = i3157[58]
  i3156.m_overflowMode = i3157[59]
  request.r(i3157[60], i3157[61], 0, i3156, 'm_linkedTextComponent')
  request.r(i3157[62], i3157[63], 0, i3156, 'parentLinkedComponent')
  i3156.m_enableKerning = !!i3157[64]
  var i3163 = i3157[65]
  var i3162 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i3163.length; i += 1) {
    i3162.add(i3163[i + 0]);
  }
  i3156.m_ActiveFontFeatures = i3162
  i3156.m_enableExtraPadding = !!i3157[66]
  i3156.checkPaddingRequired = !!i3157[67]
  i3156.m_isRichText = !!i3157[68]
  i3156.m_parseCtrlCharacters = !!i3157[69]
  i3156.m_isOrthographic = !!i3157[70]
  i3156.m_isCullingEnabled = !!i3157[71]
  i3156.m_horizontalMapping = i3157[72]
  i3156.m_verticalMapping = i3157[73]
  i3156.m_uvLineOffset = i3157[74]
  i3156.m_geometrySortingOrder = i3157[75]
  i3156.m_IsTextObjectScaleStatic = !!i3157[76]
  i3156.m_VertexBufferAutoSizeReduction = !!i3157[77]
  i3156.m_useMaxVisibleDescender = !!i3157[78]
  i3156.m_pageToDisplay = i3157[79]
  i3156.m_margin = new pc.Vec4( i3157[80], i3157[81], i3157[82], i3157[83] )
  i3156.m_isUsingLegacyAnimationComponent = !!i3157[84]
  i3156.m_isVolumetricText = !!i3157[85]
  request.r(i3157[86], i3157[87], 0, i3156, 'm_Material')
  i3156.m_EmojiFallbackSupport = !!i3157[88]
  i3156.m_Maskable = !!i3157[89]
  i3156.m_Color = new pc.Color(i3157[90], i3157[91], i3157[92], i3157[93])
  i3156.m_RaycastTarget = !!i3157[94]
  i3156.m_RaycastPadding = new pc.Vec4( i3157[95], i3157[96], i3157[97], i3157[98] )
  return i3156
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i3166 = root || request.c( 'TMPro.VertexGradient' )
  var i3167 = data
  i3166.topLeft = new pc.Color(i3167[0], i3167[1], i3167[2], i3167[3])
  i3166.topRight = new pc.Color(i3167[4], i3167[5], i3167[6], i3167[7])
  i3166.bottomLeft = new pc.Color(i3167[8], i3167[9], i3167[10], i3167[11])
  i3166.bottomRight = new pc.Color(i3167[12], i3167[13], i3167[14], i3167[15])
  return i3166
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i3170 = root || request.c( 'UnityEngine.UI.Button' )
  var i3171 = data
  i3170.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i3171[0], i3170.m_OnClick)
  i3170.m_Navigation = request.d('UnityEngine.UI.Navigation', i3171[1], i3170.m_Navigation)
  i3170.m_Transition = i3171[2]
  i3170.m_Colors = request.d('UnityEngine.UI.ColorBlock', i3171[3], i3170.m_Colors)
  i3170.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i3171[4], i3170.m_SpriteState)
  i3170.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i3171[5], i3170.m_AnimationTriggers)
  i3170.m_Interactable = !!i3171[6]
  request.r(i3171[7], i3171[8], 0, i3170, 'm_TargetGraphic')
  return i3170
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i3172 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i3173 = data
  i3172.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i3173[0], i3172.m_PersistentCalls)
  return i3172
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i3174 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i3175 = data
  var i3177 = i3175[0]
  var i3176 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i3177.length; i += 1) {
    i3176.add(request.d('UnityEngine.Events.PersistentCall', i3177[i + 0]));
  }
  i3174.m_Calls = i3176
  return i3174
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i3180 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i3181 = data
  request.r(i3181[0], i3181[1], 0, i3180, 'm_Target')
  i3180.m_TargetAssemblyTypeName = i3181[2]
  i3180.m_MethodName = i3181[3]
  i3180.m_Mode = i3181[4]
  i3180.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i3181[5], i3180.m_Arguments)
  i3180.m_CallState = i3181[6]
  return i3180
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i3182 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i3183 = data
  request.r(i3183[0], i3183[1], 0, i3182, 'm_ObjectArgument')
  i3182.m_ObjectArgumentAssemblyTypeName = i3183[2]
  i3182.m_IntArgument = i3183[3]
  i3182.m_FloatArgument = i3183[4]
  i3182.m_StringArgument = i3183[5]
  i3182.m_BoolArgument = !!i3183[6]
  return i3182
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i3184 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i3185 = data
  i3184.m_Mode = i3185[0]
  i3184.m_WrapAround = !!i3185[1]
  request.r(i3185[2], i3185[3], 0, i3184, 'm_SelectOnUp')
  request.r(i3185[4], i3185[5], 0, i3184, 'm_SelectOnDown')
  request.r(i3185[6], i3185[7], 0, i3184, 'm_SelectOnLeft')
  request.r(i3185[8], i3185[9], 0, i3184, 'm_SelectOnRight')
  return i3184
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i3186 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i3187 = data
  i3186.m_NormalColor = new pc.Color(i3187[0], i3187[1], i3187[2], i3187[3])
  i3186.m_HighlightedColor = new pc.Color(i3187[4], i3187[5], i3187[6], i3187[7])
  i3186.m_PressedColor = new pc.Color(i3187[8], i3187[9], i3187[10], i3187[11])
  i3186.m_SelectedColor = new pc.Color(i3187[12], i3187[13], i3187[14], i3187[15])
  i3186.m_DisabledColor = new pc.Color(i3187[16], i3187[17], i3187[18], i3187[19])
  i3186.m_ColorMultiplier = i3187[20]
  i3186.m_FadeDuration = i3187[21]
  return i3186
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i3188 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i3189 = data
  request.r(i3189[0], i3189[1], 0, i3188, 'm_HighlightedSprite')
  request.r(i3189[2], i3189[3], 0, i3188, 'm_PressedSprite')
  request.r(i3189[4], i3189[5], 0, i3188, 'm_SelectedSprite')
  request.r(i3189[6], i3189[7], 0, i3188, 'm_DisabledSprite')
  return i3188
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i3190 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i3191 = data
  i3190.m_NormalTrigger = i3191[0]
  i3190.m_HighlightedTrigger = i3191[1]
  i3190.m_PressedTrigger = i3191[2]
  i3190.m_SelectedTrigger = i3191[3]
  i3190.m_DisabledTrigger = i3191[4]
  return i3190
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i3192 = root || request.c( 'UnityEngine.UI.Mask' )
  var i3193 = data
  i3192.m_ShowMaskGraphic = !!i3193[0]
  return i3192
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i3194 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i3195 = data
  request.r(i3195[0], i3195[1], 0, i3194, 'clip')
  request.r(i3195[2], i3195[3], 0, i3194, 'outputAudioMixerGroup')
  i3194.playOnAwake = !!i3195[4]
  i3194.loop = !!i3195[5]
  i3194.time = i3195[6]
  i3194.volume = i3195[7]
  i3194.pitch = i3195[8]
  i3194.enabled = !!i3195[9]
  return i3194
}

Deserializers["GameController"] = function (request, data, root) {
  var i3196 = root || request.c( 'GameController' )
  var i3197 = data
  request.r(i3197[0], i3197[1], 0, i3196, '_tutorialHand')
  request.r(i3197[2], i3197[3], 0, i3196, '_tutorialFrom')
  request.r(i3197[4], i3197[5], 0, i3196, '_tutorialTo')
  i3196._tutorialScaleDuration = i3197[6]
  i3196._tutorialMoveDuration = i3197[7]
  i3196._tutorialStartDelay = i3197[8]
  var i3199 = i3197[9]
  var i3198 = new (System.Collections.Generic.List$1(Bridge.ns('Target')))
  for(var i = 0; i < i3199.length; i += 2) {
  request.r(i3199[i + 0], i3199[i + 1], 1, i3198, '')
  }
  i3196._targets = i3198
  return i3196
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i3202 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i3203 = data
  request.r(i3203[0], i3203[1], 0, i3202, 'skeletonDataAsset')
  request.r(i3203[2], i3203[3], 0, i3202, 'additiveMaterial')
  request.r(i3203[4], i3203[5], 0, i3202, 'multiplyMaterial')
  request.r(i3203[6], i3203[7], 0, i3202, 'screenMaterial')
  i3202.forceAdditiveMaterial = !!i3203[8]
  i3202.initialSkinName = i3203[9]
  i3202.initialFlipX = !!i3203[10]
  i3202.initialFlipY = !!i3203[11]
  i3202.startingAnimation = i3203[12]
  i3202.startingLoop = !!i3203[13]
  i3202.timeScale = i3203[14]
  i3202.freeze = !!i3203[15]
  i3202.layoutScaleMode = i3203[16]
  i3202.updateWhenInvisible = i3203[17]
  i3202.allowMultipleCanvasRenderers = !!i3203[18]
  var i3205 = i3203[19]
  var i3204 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i3205.length; i += 2) {
  request.r(i3205[i + 0], i3205[i + 1], 1, i3204, '')
  }
  i3202.canvasRenderers = i3204
  i3202.enableSeparatorSlots = !!i3203[20]
  i3202.updateSeparatorPartLocation = !!i3203[21]
  i3202.updateSeparatorPartScale = !!i3203[22]
  i3202.disableMeshAssignmentOnOverride = !!i3203[23]
  i3202.m_SkeletonColor = new pc.Color(i3203[24], i3203[25], i3203[26], i3203[27])
  i3202.referenceSize = new pc.Vec2( i3203[28], i3203[29] )
  i3202.pivotOffset = new pc.Vec2( i3203[30], i3203[31] )
  i3202.referenceScale = i3203[32]
  i3202.layoutScale = i3203[33]
  i3202.rectTransformSize = new pc.Vec2( i3203[34], i3203[35] )
  i3202.editReferenceRect = !!i3203[36]
  var i3207 = i3203[37]
  var i3206 = []
  for(var i = 0; i < i3207.length; i += 1) {
    i3206.push( i3207[i + 0] );
  }
  i3202.separatorSlotNames = i3206
  var i3209 = i3203[38]
  var i3208 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i3209.length; i += 2) {
  request.r(i3209[i + 0], i3209[i + 1], 1, i3208, '')
  }
  i3202.separatorParts = i3208
  i3202.physicsPositionInheritanceFactor = new pc.Vec2( i3203[39], i3203[40] )
  i3202.physicsRotationInheritanceFactor = i3203[41]
  request.r(i3203[42], i3203[43], 0, i3202, 'physicsMovementRelativeTo')
  i3202.meshGenerator = request.d('Spine.Unity.MeshGenerator', i3203[44], i3202.meshGenerator)
  i3202.updateTiming = i3203[45]
  i3202.unscaledTime = !!i3203[46]
  request.r(i3203[47], i3203[48], 0, i3202, 'm_Material')
  i3202.m_Maskable = !!i3203[49]
  i3202.m_Color = new pc.Color(i3203[50], i3203[51], i3203[52], i3203[53])
  i3202.m_RaycastTarget = !!i3203[54]
  i3202.m_RaycastPadding = new pc.Vec4( i3203[55], i3203[56], i3203[57], i3203[58] )
  return i3202
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i3216 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i3217 = data
  i3216.settings = request.d('Spine.Unity.MeshGenerator+Settings', i3217[0], i3216.settings)
  return i3216
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i3218 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i3219 = data
  i3218.useClipping = !!i3219[0]
  i3218.zSpacing = i3219[1]
  i3218.tintBlack = !!i3219[2]
  i3218.canvasGroupCompatible = !!i3219[3]
  i3218.pmaVertexColors = !!i3219[4]
  i3218.addNormals = !!i3219[5]
  i3218.calculateTangents = !!i3219[6]
  i3218.immutableTriangles = !!i3219[7]
  return i3218
}

Deserializers["Playable.Window"] = function (request, data, root) {
  var i3220 = root || request.c( 'Playable.Window' )
  var i3221 = data
  i3220._animWindow = i3221[0]
  i3220._animGhost = i3221[1]
  request.r(i3221[2], i3221[3], 0, i3220, '_skeletonWindow')
  request.r(i3221[4], i3221[5], 0, i3220, '_skeletonGhost')
  return i3220
}

Deserializers["SpineEventSoundPlayer"] = function (request, data, root) {
  var i3222 = root || request.c( 'SpineEventSoundPlayer' )
  var i3223 = data
  request.r(i3223[0], i3223[1], 0, i3222, 'skeletonAnimation')
  request.r(i3223[2], i3223[3], 0, i3222, 'skeletonGraphic')
  request.r(i3223[4], i3223[5], 0, i3222, 'audioSource')
  var i3225 = i3223[6]
  var i3224 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioClip')))
  for(var i = 0; i < i3225.length; i += 2) {
  request.r(i3225[i + 0], i3225[i + 1], 1, i3224, '')
  }
  i3222.audioClips = i3224
  return i3222
}

Deserializers["Girl"] = function (request, data, root) {
  var i3228 = root || request.c( 'Girl' )
  var i3229 = data
  request.r(i3229[0], i3229[1], 0, i3228, '_skeletonGraphic')
  i3228._defaultAnimation = request.d('SpineAnimationData', i3229[2], i3228._defaultAnimation)
  return i3228
}

Deserializers["SpineAnimationData"] = function (request, data, root) {
  var i3230 = root || request.c( 'SpineAnimationData' )
  var i3231 = data
  i3230.animationName = i3231[0]
  i3230.loop = !!i3231[1]
  return i3230
}

Deserializers["Target"] = function (request, data, root) {
  var i3232 = root || request.c( 'Target' )
  var i3233 = data
  request.r(i3233[0], i3233[1], 0, i3232, '_skeletonGraphic')
  request.r(i3233[2], i3233[3], 0, i3232, '_dropArea')
  var i3235 = i3233[4]
  var i3234 = new (System.Collections.Generic.List$1(Bridge.ns('Target+TargetReaction')))
  for(var i = 0; i < i3235.length; i += 1) {
    i3234.add(request.d('Target+TargetReaction', i3235[i + 0]));
  }
  i3232._reactions = i3234
  return i3232
}

Deserializers["Target+TargetReaction"] = function (request, data, root) {
  var i3238 = root || request.c( 'Target+TargetReaction' )
  var i3239 = data
  i3238.itemType = i3239[0]
  var i3241 = i3239[1]
  var i3240 = new (System.Collections.Generic.List$1(Bridge.ns('SpineAnimationData')))
  for(var i = 0; i < i3241.length; i += 1) {
    i3240.add(request.d('SpineAnimationData', i3241[i + 0]));
  }
  i3238.animations = i3240
  return i3238
}

Deserializers["Item"] = function (request, data, root) {
  var i3244 = root || request.c( 'Item' )
  var i3245 = data
  i3244._itemType = i3245[0]
  request.r(i3245[1], i3245[2], 0, i3244, '_normalVisual')
  request.r(i3245[3], i3245[4], 0, i3244, '_activeVisual')
  request.r(i3245[5], i3245[6], 0, i3244, '_girl')
  request.r(i3245[7], i3245[8], 0, i3244, '_skeletonGraphic')
  var i3247 = i3245[9]
  var i3246 = new (System.Collections.Generic.List$1(Bridge.ns('SpineAnimationData')))
  for(var i = 0; i < i3247.length; i += 1) {
    i3246.add(request.d('SpineAnimationData', i3247[i + 0]));
  }
  i3244._girlAnimations = i3246
  i3244._girlSkinName = i3245[10]
  i3244._dropDetectionPadding = i3245[11]
  request.r(i3245[12], i3245[13], 0, i3244, '_dropSound')
  return i3244
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i3248 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i3249 = data
  i3248.m_Alpha = i3249[0]
  i3248.m_Interactable = !!i3249[1]
  i3248.m_BlocksRaycasts = !!i3249[2]
  i3248.m_IgnoreParentGroups = !!i3249[3]
  i3248.enabled = !!i3249[4]
  return i3248
}

Deserializers["UnityEngine.UI.HorizontalLayoutGroup"] = function (request, data, root) {
  var i3250 = root || request.c( 'UnityEngine.UI.HorizontalLayoutGroup' )
  var i3251 = data
  i3250.m_Spacing = i3251[0]
  i3250.m_ChildForceExpandWidth = !!i3251[1]
  i3250.m_ChildForceExpandHeight = !!i3251[2]
  i3250.m_ChildControlWidth = !!i3251[3]
  i3250.m_ChildControlHeight = !!i3251[4]
  i3250.m_ChildScaleWidth = !!i3251[5]
  i3250.m_ChildScaleHeight = !!i3251[6]
  i3250.m_ReverseArrangement = !!i3251[7]
  i3250.m_Padding = UnityEngine.RectOffset.FromPaddings(i3251[8], i3251[9], i3251[10], i3251[11])
  i3250.m_ChildAlignment = i3251[12]
  return i3250
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i3252 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i3253 = data
  i3252.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i3253[0], i3252.main)
  i3252.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i3253[1], i3252.colorBySpeed)
  i3252.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i3253[2], i3252.colorOverLifetime)
  i3252.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i3253[3], i3252.emission)
  i3252.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i3253[4], i3252.rotationBySpeed)
  i3252.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i3253[5], i3252.rotationOverLifetime)
  i3252.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i3253[6], i3252.shape)
  i3252.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i3253[7], i3252.sizeBySpeed)
  i3252.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i3253[8], i3252.sizeOverLifetime)
  i3252.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i3253[9], i3252.textureSheetAnimation)
  i3252.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i3253[10], i3252.velocityOverLifetime)
  i3252.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i3253[11], i3252.noise)
  i3252.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i3253[12], i3252.inheritVelocity)
  i3252.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i3253[13], i3252.forceOverLifetime)
  i3252.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i3253[14], i3252.limitVelocityOverLifetime)
  i3252.useAutoRandomSeed = !!i3253[15]
  i3252.randomSeed = i3253[16]
  return i3252
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i3254 = root || new pc.ParticleSystemMain()
  var i3255 = data
  i3254.duration = i3255[0]
  i3254.loop = !!i3255[1]
  i3254.prewarm = !!i3255[2]
  i3254.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3255[3], i3254.startDelay)
  i3254.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3255[4], i3254.startLifetime)
  i3254.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3255[5], i3254.startSpeed)
  i3254.startSize3D = !!i3255[6]
  i3254.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3255[7], i3254.startSizeX)
  i3254.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3255[8], i3254.startSizeY)
  i3254.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3255[9], i3254.startSizeZ)
  i3254.startRotation3D = !!i3255[10]
  i3254.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3255[11], i3254.startRotationX)
  i3254.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3255[12], i3254.startRotationY)
  i3254.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3255[13], i3254.startRotationZ)
  i3254.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i3255[14], i3254.startColor)
  i3254.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3255[15], i3254.gravityModifier)
  i3254.simulationSpace = i3255[16]
  request.r(i3255[17], i3255[18], 0, i3254, 'customSimulationSpace')
  i3254.simulationSpeed = i3255[19]
  i3254.useUnscaledTime = !!i3255[20]
  i3254.scalingMode = i3255[21]
  i3254.playOnAwake = !!i3255[22]
  i3254.maxParticles = i3255[23]
  i3254.emitterVelocityMode = i3255[24]
  i3254.stopAction = i3255[25]
  return i3254
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i3256 = root || new pc.MinMaxCurve()
  var i3257 = data
  i3256.mode = i3257[0]
  i3256.curveMin = new pc.AnimationCurve( { keys_flow: i3257[1] } )
  i3256.curveMax = new pc.AnimationCurve( { keys_flow: i3257[2] } )
  i3256.curveMultiplier = i3257[3]
  i3256.constantMin = i3257[4]
  i3256.constantMax = i3257[5]
  return i3256
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i3258 = root || new pc.MinMaxGradient()
  var i3259 = data
  i3258.mode = i3259[0]
  i3258.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i3259[1], i3258.gradientMin)
  i3258.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i3259[2], i3258.gradientMax)
  i3258.colorMin = new pc.Color(i3259[3], i3259[4], i3259[5], i3259[6])
  i3258.colorMax = new pc.Color(i3259[7], i3259[8], i3259[9], i3259[10])
  return i3258
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i3260 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i3261 = data
  i3260.mode = i3261[0]
  var i3263 = i3261[1]
  var i3262 = []
  for(var i = 0; i < i3263.length; i += 1) {
    i3262.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i3263[i + 0]) );
  }
  i3260.colorKeys = i3262
  var i3265 = i3261[2]
  var i3264 = []
  for(var i = 0; i < i3265.length; i += 1) {
    i3264.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i3265[i + 0]) );
  }
  i3260.alphaKeys = i3264
  return i3260
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i3266 = root || new pc.ParticleSystemColorBySpeed()
  var i3267 = data
  i3266.enabled = !!i3267[0]
  i3266.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i3267[1], i3266.color)
  i3266.range = new pc.Vec2( i3267[2], i3267[3] )
  return i3266
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i3270 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i3271 = data
  i3270.color = new pc.Color(i3271[0], i3271[1], i3271[2], i3271[3])
  i3270.time = i3271[4]
  return i3270
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i3274 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i3275 = data
  i3274.alpha = i3275[0]
  i3274.time = i3275[1]
  return i3274
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i3276 = root || new pc.ParticleSystemColorOverLifetime()
  var i3277 = data
  i3276.enabled = !!i3277[0]
  i3276.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i3277[1], i3276.color)
  return i3276
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i3278 = root || new pc.ParticleSystemEmitter()
  var i3279 = data
  i3278.enabled = !!i3279[0]
  i3278.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3279[1], i3278.rateOverTime)
  i3278.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3279[2], i3278.rateOverDistance)
  var i3281 = i3279[3]
  var i3280 = []
  for(var i = 0; i < i3281.length; i += 1) {
    i3280.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i3281[i + 0]) );
  }
  i3278.bursts = i3280
  return i3278
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i3284 = root || new pc.ParticleSystemBurst()
  var i3285 = data
  i3284.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3285[0], i3284.count)
  i3284.cycleCount = i3285[1]
  i3284.minCount = i3285[2]
  i3284.maxCount = i3285[3]
  i3284.repeatInterval = i3285[4]
  i3284.time = i3285[5]
  return i3284
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i3286 = root || new pc.ParticleSystemRotationBySpeed()
  var i3287 = data
  i3286.enabled = !!i3287[0]
  i3286.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3287[1], i3286.x)
  i3286.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3287[2], i3286.y)
  i3286.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3287[3], i3286.z)
  i3286.separateAxes = !!i3287[4]
  i3286.range = new pc.Vec2( i3287[5], i3287[6] )
  return i3286
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i3288 = root || new pc.ParticleSystemRotationOverLifetime()
  var i3289 = data
  i3288.enabled = !!i3289[0]
  i3288.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3289[1], i3288.x)
  i3288.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3289[2], i3288.y)
  i3288.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3289[3], i3288.z)
  i3288.separateAxes = !!i3289[4]
  return i3288
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i3290 = root || new pc.ParticleSystemShape()
  var i3291 = data
  i3290.enabled = !!i3291[0]
  i3290.shapeType = i3291[1]
  i3290.randomDirectionAmount = i3291[2]
  i3290.sphericalDirectionAmount = i3291[3]
  i3290.randomPositionAmount = i3291[4]
  i3290.alignToDirection = !!i3291[5]
  i3290.radius = i3291[6]
  i3290.radiusMode = i3291[7]
  i3290.radiusSpread = i3291[8]
  i3290.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3291[9], i3290.radiusSpeed)
  i3290.radiusThickness = i3291[10]
  i3290.angle = i3291[11]
  i3290.length = i3291[12]
  i3290.boxThickness = new pc.Vec3( i3291[13], i3291[14], i3291[15] )
  i3290.meshShapeType = i3291[16]
  request.r(i3291[17], i3291[18], 0, i3290, 'mesh')
  request.r(i3291[19], i3291[20], 0, i3290, 'meshRenderer')
  request.r(i3291[21], i3291[22], 0, i3290, 'skinnedMeshRenderer')
  i3290.useMeshMaterialIndex = !!i3291[23]
  i3290.meshMaterialIndex = i3291[24]
  i3290.useMeshColors = !!i3291[25]
  i3290.normalOffset = i3291[26]
  i3290.arc = i3291[27]
  i3290.arcMode = i3291[28]
  i3290.arcSpread = i3291[29]
  i3290.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3291[30], i3290.arcSpeed)
  i3290.donutRadius = i3291[31]
  i3290.position = new pc.Vec3( i3291[32], i3291[33], i3291[34] )
  i3290.rotation = new pc.Vec3( i3291[35], i3291[36], i3291[37] )
  i3290.scale = new pc.Vec3( i3291[38], i3291[39], i3291[40] )
  return i3290
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i3292 = root || new pc.ParticleSystemSizeBySpeed()
  var i3293 = data
  i3292.enabled = !!i3293[0]
  i3292.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3293[1], i3292.x)
  i3292.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3293[2], i3292.y)
  i3292.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3293[3], i3292.z)
  i3292.separateAxes = !!i3293[4]
  i3292.range = new pc.Vec2( i3293[5], i3293[6] )
  return i3292
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i3294 = root || new pc.ParticleSystemSizeOverLifetime()
  var i3295 = data
  i3294.enabled = !!i3295[0]
  i3294.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3295[1], i3294.x)
  i3294.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3295[2], i3294.y)
  i3294.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3295[3], i3294.z)
  i3294.separateAxes = !!i3295[4]
  return i3294
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i3296 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i3297 = data
  i3296.enabled = !!i3297[0]
  i3296.mode = i3297[1]
  i3296.animation = i3297[2]
  i3296.numTilesX = i3297[3]
  i3296.numTilesY = i3297[4]
  i3296.useRandomRow = !!i3297[5]
  i3296.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3297[6], i3296.frameOverTime)
  i3296.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3297[7], i3296.startFrame)
  i3296.cycleCount = i3297[8]
  i3296.rowIndex = i3297[9]
  i3296.flipU = i3297[10]
  i3296.flipV = i3297[11]
  i3296.spriteCount = i3297[12]
  var i3299 = i3297[13]
  var i3298 = []
  for(var i = 0; i < i3299.length; i += 2) {
  request.r(i3299[i + 0], i3299[i + 1], 2, i3298, '')
  }
  i3296.sprites = i3298
  return i3296
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i3302 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i3303 = data
  i3302.enabled = !!i3303[0]
  i3302.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3303[1], i3302.x)
  i3302.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3303[2], i3302.y)
  i3302.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3303[3], i3302.z)
  i3302.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3303[4], i3302.radial)
  i3302.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3303[5], i3302.speedModifier)
  i3302.space = i3303[6]
  i3302.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3303[7], i3302.orbitalX)
  i3302.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3303[8], i3302.orbitalY)
  i3302.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3303[9], i3302.orbitalZ)
  i3302.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3303[10], i3302.orbitalOffsetX)
  i3302.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3303[11], i3302.orbitalOffsetY)
  i3302.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3303[12], i3302.orbitalOffsetZ)
  return i3302
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i3304 = root || new pc.ParticleSystemNoise()
  var i3305 = data
  i3304.enabled = !!i3305[0]
  i3304.separateAxes = !!i3305[1]
  i3304.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3305[2], i3304.strengthX)
  i3304.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3305[3], i3304.strengthY)
  i3304.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3305[4], i3304.strengthZ)
  i3304.frequency = i3305[5]
  i3304.damping = !!i3305[6]
  i3304.octaveCount = i3305[7]
  i3304.octaveMultiplier = i3305[8]
  i3304.octaveScale = i3305[9]
  i3304.quality = i3305[10]
  i3304.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3305[11], i3304.scrollSpeed)
  i3304.scrollSpeedMultiplier = i3305[12]
  i3304.remapEnabled = !!i3305[13]
  i3304.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3305[14], i3304.remapX)
  i3304.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3305[15], i3304.remapY)
  i3304.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3305[16], i3304.remapZ)
  i3304.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3305[17], i3304.positionAmount)
  i3304.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3305[18], i3304.rotationAmount)
  i3304.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3305[19], i3304.sizeAmount)
  return i3304
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i3306 = root || new pc.ParticleSystemInheritVelocity()
  var i3307 = data
  i3306.enabled = !!i3307[0]
  i3306.mode = i3307[1]
  i3306.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3307[2], i3306.curve)
  return i3306
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i3308 = root || new pc.ParticleSystemForceOverLifetime()
  var i3309 = data
  i3308.enabled = !!i3309[0]
  i3308.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3309[1], i3308.x)
  i3308.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3309[2], i3308.y)
  i3308.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3309[3], i3308.z)
  i3308.space = i3309[4]
  i3308.randomized = !!i3309[5]
  return i3308
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i3310 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i3311 = data
  i3310.enabled = !!i3311[0]
  i3310.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3311[1], i3310.limit)
  i3310.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3311[2], i3310.limitX)
  i3310.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3311[3], i3310.limitY)
  i3310.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3311[4], i3310.limitZ)
  i3310.dampen = i3311[5]
  i3310.separateAxes = !!i3311[6]
  i3310.space = i3311[7]
  i3310.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3311[8], i3310.drag)
  i3310.multiplyDragByParticleSize = !!i3311[9]
  i3310.multiplyDragByParticleVelocity = !!i3311[10]
  return i3310
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i3312 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i3313 = data
  request.r(i3313[0], i3313[1], 0, i3312, 'mesh')
  i3312.meshCount = i3313[2]
  i3312.activeVertexStreamsCount = i3313[3]
  i3312.alignment = i3313[4]
  i3312.renderMode = i3313[5]
  i3312.sortMode = i3313[6]
  i3312.lengthScale = i3313[7]
  i3312.velocityScale = i3313[8]
  i3312.cameraVelocityScale = i3313[9]
  i3312.normalDirection = i3313[10]
  i3312.sortingFudge = i3313[11]
  i3312.minParticleSize = i3313[12]
  i3312.maxParticleSize = i3313[13]
  i3312.pivot = new pc.Vec3( i3313[14], i3313[15], i3313[16] )
  request.r(i3313[17], i3313[18], 0, i3312, 'trailMaterial')
  i3312.applyActiveColorSpace = !!i3313[19]
  i3312.enabled = !!i3313[20]
  request.r(i3313[21], i3313[22], 0, i3312, 'sharedMaterial')
  var i3315 = i3313[23]
  var i3314 = []
  for(var i = 0; i < i3315.length; i += 2) {
  request.r(i3315[i + 0], i3315[i + 1], 2, i3314, '')
  }
  i3312.sharedMaterials = i3314
  i3312.receiveShadows = !!i3313[24]
  i3312.shadowCastingMode = i3313[25]
  i3312.sortingLayerID = i3313[26]
  i3312.sortingOrder = i3313[27]
  i3312.lightmapIndex = i3313[28]
  i3312.lightmapSceneIndex = i3313[29]
  i3312.lightmapScaleOffset = new pc.Vec4( i3313[30], i3313[31], i3313[32], i3313[33] )
  i3312.lightProbeUsage = i3313[34]
  i3312.reflectionProbeUsage = i3313[35]
  return i3312
}

Deserializers["Playable.AudioManager"] = function (request, data, root) {
  var i3316 = root || request.c( 'Playable.AudioManager' )
  var i3317 = data
  var i3319 = i3317[0]
  var i3318 = new (System.Collections.Generic.List$1(Bridge.ns('Playable.SoundData')))
  for(var i = 0; i < i3319.length; i += 1) {
    i3318.add(request.d('Playable.SoundData', i3319[i + 0]));
  }
  i3316._sounds = i3318
  request.r(i3317[1], i3317[2], 0, i3316, '_audioMusic')
  request.r(i3317[3], i3317[4], 0, i3316, '_audioSound')
  return i3316
}

Deserializers["Playable.SoundData"] = function (request, data, root) {
  var i3322 = root || request.c( 'Playable.SoundData' )
  var i3323 = data
  i3322.Type = i3323[0]
  request.r(i3323[1], i3323[2], 0, i3322, 'Clip')
  return i3322
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i3324 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i3325 = data
  request.r(i3325[0], i3325[1], 0, i3324, 'm_FirstSelected')
  i3324.m_sendNavigationEvents = !!i3325[2]
  i3324.m_DragThreshold = i3325[3]
  return i3324
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i3326 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i3327 = data
  i3326.m_HorizontalAxis = i3327[0]
  i3326.m_VerticalAxis = i3327[1]
  i3326.m_SubmitButton = i3327[2]
  i3326.m_CancelButton = i3327[3]
  i3326.m_InputActionsPerSecond = i3327[4]
  i3326.m_RepeatDelay = i3327[5]
  i3326.m_ForceModuleActive = !!i3327[6]
  i3326.m_SendPointerHoverToParent = !!i3327[7]
  return i3326
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i3328 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i3329 = data
  i3328.ambientIntensity = i3329[0]
  i3328.reflectionIntensity = i3329[1]
  i3328.ambientMode = i3329[2]
  i3328.ambientLight = new pc.Color(i3329[3], i3329[4], i3329[5], i3329[6])
  i3328.ambientSkyColor = new pc.Color(i3329[7], i3329[8], i3329[9], i3329[10])
  i3328.ambientGroundColor = new pc.Color(i3329[11], i3329[12], i3329[13], i3329[14])
  i3328.ambientEquatorColor = new pc.Color(i3329[15], i3329[16], i3329[17], i3329[18])
  i3328.fogColor = new pc.Color(i3329[19], i3329[20], i3329[21], i3329[22])
  i3328.fogEndDistance = i3329[23]
  i3328.fogStartDistance = i3329[24]
  i3328.fogDensity = i3329[25]
  i3328.fog = !!i3329[26]
  request.r(i3329[27], i3329[28], 0, i3328, 'skybox')
  i3328.fogMode = i3329[29]
  var i3331 = i3329[30]
  var i3330 = []
  for(var i = 0; i < i3331.length; i += 1) {
    i3330.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i3331[i + 0]) );
  }
  i3328.lightmaps = i3330
  i3328.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i3329[31], i3328.lightProbes)
  i3328.lightmapsMode = i3329[32]
  i3328.mixedBakeMode = i3329[33]
  i3328.environmentLightingMode = i3329[34]
  i3328.ambientProbe = new pc.SphericalHarmonicsL2(i3329[35])
  request.r(i3329[36], i3329[37], 0, i3328, 'customReflection')
  request.r(i3329[38], i3329[39], 0, i3328, 'defaultReflection')
  i3328.defaultReflectionMode = i3329[40]
  i3328.defaultReflectionResolution = i3329[41]
  i3328.sunLightObjectId = i3329[42]
  i3328.pixelLightCount = i3329[43]
  i3328.defaultReflectionHDR = !!i3329[44]
  i3328.hasLightDataAsset = !!i3329[45]
  i3328.hasManualGenerate = !!i3329[46]
  return i3328
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i3334 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i3335 = data
  request.r(i3335[0], i3335[1], 0, i3334, 'lightmapColor')
  request.r(i3335[2], i3335[3], 0, i3334, 'lightmapDirection')
  request.r(i3335[4], i3335[5], 0, i3334, 'shadowMask')
  return i3334
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i3336 = root || new UnityEngine.LightProbes()
  var i3337 = data
  return i3336
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i3344 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i3345 = data
  var i3347 = i3345[0]
  var i3346 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i3347.length; i += 1) {
    i3346.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i3347[i + 0]));
  }
  i3344.ShaderCompilationErrors = i3346
  i3344.name = i3345[1]
  i3344.guid = i3345[2]
  var i3349 = i3345[3]
  var i3348 = []
  for(var i = 0; i < i3349.length; i += 1) {
    i3348.push( i3349[i + 0] );
  }
  i3344.shaderDefinedKeywords = i3348
  var i3351 = i3345[4]
  var i3350 = []
  for(var i = 0; i < i3351.length; i += 1) {
    i3350.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i3351[i + 0]) );
  }
  i3344.passes = i3350
  var i3353 = i3345[5]
  var i3352 = []
  for(var i = 0; i < i3353.length; i += 1) {
    i3352.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i3353[i + 0]) );
  }
  i3344.usePasses = i3352
  var i3355 = i3345[6]
  var i3354 = []
  for(var i = 0; i < i3355.length; i += 1) {
    i3354.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i3355[i + 0]) );
  }
  i3344.defaultParameterValues = i3354
  request.r(i3345[7], i3345[8], 0, i3344, 'unityFallbackShader')
  i3344.readDepth = !!i3345[9]
  i3344.hasDepthOnlyPass = !!i3345[10]
  i3344.isCreatedByShaderGraph = !!i3345[11]
  i3344.disableBatching = !!i3345[12]
  i3344.compiled = !!i3345[13]
  return i3344
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i3358 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i3359 = data
  i3358.shaderName = i3359[0]
  i3358.errorMessage = i3359[1]
  return i3358
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i3362 = root || new pc.UnityShaderPass()
  var i3363 = data
  i3362.id = i3363[0]
  i3362.subShaderIndex = i3363[1]
  i3362.name = i3363[2]
  i3362.passType = i3363[3]
  i3362.grabPassTextureName = i3363[4]
  i3362.usePass = !!i3363[5]
  i3362.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3363[6], i3362.zTest)
  i3362.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3363[7], i3362.zWrite)
  i3362.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3363[8], i3362.culling)
  i3362.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i3363[9], i3362.blending)
  i3362.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i3363[10], i3362.alphaBlending)
  i3362.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3363[11], i3362.colorWriteMask)
  i3362.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3363[12], i3362.offsetUnits)
  i3362.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3363[13], i3362.offsetFactor)
  i3362.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3363[14], i3362.stencilRef)
  i3362.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3363[15], i3362.stencilReadMask)
  i3362.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3363[16], i3362.stencilWriteMask)
  i3362.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i3363[17], i3362.stencilOp)
  i3362.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i3363[18], i3362.stencilOpFront)
  i3362.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i3363[19], i3362.stencilOpBack)
  var i3365 = i3363[20]
  var i3364 = []
  for(var i = 0; i < i3365.length; i += 1) {
    i3364.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i3365[i + 0]) );
  }
  i3362.tags = i3364
  var i3367 = i3363[21]
  var i3366 = []
  for(var i = 0; i < i3367.length; i += 1) {
    i3366.push( i3367[i + 0] );
  }
  i3362.passDefinedKeywords = i3366
  var i3369 = i3363[22]
  var i3368 = []
  for(var i = 0; i < i3369.length; i += 1) {
    i3368.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i3369[i + 0]) );
  }
  i3362.passDefinedKeywordGroups = i3368
  var i3371 = i3363[23]
  var i3370 = []
  for(var i = 0; i < i3371.length; i += 1) {
    i3370.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i3371[i + 0]) );
  }
  i3362.variants = i3370
  var i3373 = i3363[24]
  var i3372 = []
  for(var i = 0; i < i3373.length; i += 1) {
    i3372.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i3373[i + 0]) );
  }
  i3362.excludedVariants = i3372
  i3362.hasDepthReader = !!i3363[25]
  return i3362
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i3374 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i3375 = data
  i3374.val = i3375[0]
  i3374.name = i3375[1]
  return i3374
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i3376 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i3377 = data
  i3376.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3377[0], i3376.src)
  i3376.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3377[1], i3376.dst)
  i3376.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3377[2], i3376.op)
  return i3376
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i3378 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i3379 = data
  i3378.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3379[0], i3378.pass)
  i3378.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3379[1], i3378.fail)
  i3378.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3379[2], i3378.zFail)
  i3378.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3379[3], i3378.comp)
  return i3378
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i3382 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i3383 = data
  i3382.name = i3383[0]
  i3382.value = i3383[1]
  return i3382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i3386 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i3387 = data
  var i3389 = i3387[0]
  var i3388 = []
  for(var i = 0; i < i3389.length; i += 1) {
    i3388.push( i3389[i + 0] );
  }
  i3386.keywords = i3388
  i3386.hasDiscard = !!i3387[1]
  return i3386
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i3392 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i3393 = data
  i3392.passId = i3393[0]
  i3392.subShaderIndex = i3393[1]
  var i3395 = i3393[2]
  var i3394 = []
  for(var i = 0; i < i3395.length; i += 1) {
    i3394.push( i3395[i + 0] );
  }
  i3392.keywords = i3394
  i3392.vertexProgram = i3393[3]
  i3392.fragmentProgram = i3393[4]
  i3392.exportedForWebGl2 = !!i3393[5]
  i3392.readDepth = !!i3393[6]
  return i3392
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i3398 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i3399 = data
  request.r(i3399[0], i3399[1], 0, i3398, 'shader')
  i3398.pass = i3399[2]
  return i3398
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i3402 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i3403 = data
  i3402.name = i3403[0]
  i3402.type = i3403[1]
  i3402.value = new pc.Vec4( i3403[2], i3403[3], i3403[4], i3403[5] )
  i3402.textureValue = i3403[6]
  i3402.shaderPropertyFlag = i3403[7]
  return i3402
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i3404 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i3405 = data
  i3404.name = i3405[0]
  request.r(i3405[1], i3405[2], 0, i3404, 'texture')
  i3404.aabb = i3405[3]
  i3404.vertices = i3405[4]
  i3404.triangles = i3405[5]
  i3404.textureRect = UnityEngine.Rect.MinMaxRect(i3405[6], i3405[7], i3405[8], i3405[9])
  i3404.packedRect = UnityEngine.Rect.MinMaxRect(i3405[10], i3405[11], i3405[12], i3405[13])
  i3404.border = new pc.Vec4( i3405[14], i3405[15], i3405[16], i3405[17] )
  i3404.transparency = i3405[18]
  i3404.bounds = i3405[19]
  i3404.pixelsPerUnit = i3405[20]
  i3404.textureWidth = i3405[21]
  i3404.textureHeight = i3405[22]
  i3404.nativeSize = new pc.Vec2( i3405[23], i3405[24] )
  i3404.pivot = new pc.Vec2( i3405[25], i3405[26] )
  i3404.textureRectOffset = new pc.Vec2( i3405[27], i3405[28] )
  return i3404
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i3406 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i3407 = data
  i3406.name = i3407[0]
  return i3406
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i3408 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i3409 = data
  i3408.name = i3409[0]
  i3408.ascent = i3409[1]
  i3408.originalLineHeight = i3409[2]
  i3408.fontSize = i3409[3]
  var i3411 = i3409[4]
  var i3410 = []
  for(var i = 0; i < i3411.length; i += 1) {
    i3410.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i3411[i + 0]) );
  }
  i3408.characterInfo = i3410
  request.r(i3409[5], i3409[6], 0, i3408, 'texture')
  i3408.originalFontSize = i3409[7]
  return i3408
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i3414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i3415 = data
  i3414.index = i3415[0]
  i3414.advance = i3415[1]
  i3414.bearing = i3415[2]
  i3414.glyphWidth = i3415[3]
  i3414.glyphHeight = i3415[4]
  i3414.minX = i3415[5]
  i3414.maxX = i3415[6]
  i3414.minY = i3415[7]
  i3414.maxY = i3415[8]
  i3414.uvBottomLeftX = i3415[9]
  i3414.uvBottomLeftY = i3415[10]
  i3414.uvBottomRightX = i3415[11]
  i3414.uvBottomRightY = i3415[12]
  i3414.uvTopLeftX = i3415[13]
  i3414.uvTopLeftY = i3415[14]
  i3414.uvTopRightX = i3415[15]
  i3414.uvTopRightY = i3415[16]
  return i3414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i3416 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i3417 = data
  i3416.name = i3417[0]
  i3416.bytes64 = i3417[1]
  i3416.data = i3417[2]
  return i3416
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i3418 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i3419 = data
  i3418.normalStyle = i3419[0]
  i3418.normalSpacingOffset = i3419[1]
  i3418.boldStyle = i3419[2]
  i3418.boldSpacing = i3419[3]
  i3418.italicStyle = i3419[4]
  i3418.tabSize = i3419[5]
  request.r(i3419[6], i3419[7], 0, i3418, 'atlas')
  i3418.m_SourceFontFileGUID = i3419[8]
  i3418.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i3419[9], i3418.m_CreationSettings)
  request.r(i3419[10], i3419[11], 0, i3418, 'm_SourceFontFile')
  i3418.m_SourceFontFilePath = i3419[12]
  i3418.m_AtlasPopulationMode = i3419[13]
  i3418.InternalDynamicOS = !!i3419[14]
  var i3421 = i3419[15]
  var i3420 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i3421.length; i += 1) {
    i3420.add(request.d('UnityEngine.TextCore.Glyph', i3421[i + 0]));
  }
  i3418.m_GlyphTable = i3420
  var i3423 = i3419[16]
  var i3422 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i3423.length; i += 1) {
    i3422.add(request.d('TMPro.TMP_Character', i3423[i + 0]));
  }
  i3418.m_CharacterTable = i3422
  var i3425 = i3419[17]
  var i3424 = []
  for(var i = 0; i < i3425.length; i += 2) {
  request.r(i3425[i + 0], i3425[i + 1], 2, i3424, '')
  }
  i3418.m_AtlasTextures = i3424
  i3418.m_AtlasTextureIndex = i3419[18]
  i3418.m_IsMultiAtlasTexturesEnabled = !!i3419[19]
  i3418.m_GetFontFeatures = !!i3419[20]
  i3418.m_ClearDynamicDataOnBuild = !!i3419[21]
  i3418.m_AtlasWidth = i3419[22]
  i3418.m_AtlasHeight = i3419[23]
  i3418.m_AtlasPadding = i3419[24]
  i3418.m_AtlasRenderMode = i3419[25]
  var i3427 = i3419[26]
  var i3426 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i3427.length; i += 1) {
    i3426.add(request.d('UnityEngine.TextCore.GlyphRect', i3427[i + 0]));
  }
  i3418.m_UsedGlyphRects = i3426
  var i3429 = i3419[27]
  var i3428 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i3429.length; i += 1) {
    i3428.add(request.d('UnityEngine.TextCore.GlyphRect', i3429[i + 0]));
  }
  i3418.m_FreeGlyphRects = i3428
  i3418.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i3419[28], i3418.m_FontFeatureTable)
  i3418.m_ShouldReimportFontFeatures = !!i3419[29]
  var i3431 = i3419[30]
  var i3430 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i3431.length; i += 2) {
  request.r(i3431[i + 0], i3431[i + 1], 1, i3430, '')
  }
  i3418.m_FallbackFontAssetTable = i3430
  var i3433 = i3419[31]
  var i3432 = []
  for(var i = 0; i < i3433.length; i += 1) {
    i3432.push( request.d('TMPro.TMP_FontWeightPair', i3433[i + 0]) );
  }
  i3418.m_FontWeightTable = i3432
  var i3435 = i3419[32]
  var i3434 = []
  for(var i = 0; i < i3435.length; i += 1) {
    i3434.push( request.d('TMPro.TMP_FontWeightPair', i3435[i + 0]) );
  }
  i3418.fontWeights = i3434
  i3418.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i3419[33], i3418.m_fontInfo)
  var i3437 = i3419[34]
  var i3436 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i3437.length; i += 1) {
    i3436.add(request.d('TMPro.TMP_Glyph', i3437[i + 0]));
  }
  i3418.m_glyphInfoList = i3436
  i3418.m_KerningTable = request.d('TMPro.KerningTable', i3419[35], i3418.m_KerningTable)
  var i3439 = i3419[36]
  var i3438 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i3439.length; i += 2) {
  request.r(i3439[i + 0], i3439[i + 1], 1, i3438, '')
  }
  i3418.fallbackFontAssets = i3438
  i3418.m_Version = i3419[37]
  i3418.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i3419[38], i3418.m_FaceInfo)
  request.r(i3419[39], i3419[40], 0, i3418, 'm_Material')
  return i3418
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i3440 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i3441 = data
  i3440.sourceFontFileName = i3441[0]
  i3440.sourceFontFileGUID = i3441[1]
  i3440.faceIndex = i3441[2]
  i3440.pointSizeSamplingMode = i3441[3]
  i3440.pointSize = i3441[4]
  i3440.padding = i3441[5]
  i3440.paddingMode = i3441[6]
  i3440.packingMode = i3441[7]
  i3440.atlasWidth = i3441[8]
  i3440.atlasHeight = i3441[9]
  i3440.characterSetSelectionMode = i3441[10]
  i3440.characterSequence = i3441[11]
  i3440.referencedFontAssetGUID = i3441[12]
  i3440.referencedTextAssetGUID = i3441[13]
  i3440.fontStyle = i3441[14]
  i3440.fontStyleModifier = i3441[15]
  i3440.renderMode = i3441[16]
  i3440.includeFontFeatures = !!i3441[17]
  return i3440
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i3444 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i3445 = data
  i3444.m_Index = i3445[0]
  i3444.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i3445[1], i3444.m_Metrics)
  i3444.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i3445[2], i3444.m_GlyphRect)
  i3444.m_Scale = i3445[3]
  i3444.m_AtlasIndex = i3445[4]
  i3444.m_ClassDefinitionType = i3445[5]
  return i3444
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i3446 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i3447 = data
  i3446.m_Width = i3447[0]
  i3446.m_Height = i3447[1]
  i3446.m_HorizontalBearingX = i3447[2]
  i3446.m_HorizontalBearingY = i3447[3]
  i3446.m_HorizontalAdvance = i3447[4]
  return i3446
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i3448 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i3449 = data
  i3448.m_X = i3449[0]
  i3448.m_Y = i3449[1]
  i3448.m_Width = i3449[2]
  i3448.m_Height = i3449[3]
  return i3448
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i3452 = root || request.c( 'TMPro.TMP_Character' )
  var i3453 = data
  i3452.m_ElementType = i3453[0]
  i3452.m_Unicode = i3453[1]
  i3452.m_GlyphIndex = i3453[2]
  i3452.m_Scale = i3453[3]
  return i3452
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i3458 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i3459 = data
  var i3461 = i3459[0]
  var i3460 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i3461.length; i += 1) {
    i3460.add(request.d('TMPro.MultipleSubstitutionRecord', i3461[i + 0]));
  }
  i3458.m_MultipleSubstitutionRecords = i3460
  var i3463 = i3459[1]
  var i3462 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i3463.length; i += 1) {
    i3462.add(request.d('TMPro.LigatureSubstitutionRecord', i3463[i + 0]));
  }
  i3458.m_LigatureSubstitutionRecords = i3462
  var i3465 = i3459[2]
  var i3464 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i3465.length; i += 1) {
    i3464.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i3465[i + 0]));
  }
  i3458.m_GlyphPairAdjustmentRecords = i3464
  var i3467 = i3459[3]
  var i3466 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i3467.length; i += 1) {
    i3466.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i3467[i + 0]));
  }
  i3458.m_MarkToBaseAdjustmentRecords = i3466
  var i3469 = i3459[4]
  var i3468 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i3469.length; i += 1) {
    i3468.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i3469[i + 0]));
  }
  i3458.m_MarkToMarkAdjustmentRecords = i3468
  return i3458
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i3472 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i3473 = data
  i3472.m_TargetGlyphID = i3473[0]
  i3472.m_SubstituteGlyphIDs = i3473[1]
  return i3472
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i3476 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i3477 = data
  i3476.m_ComponentGlyphIDs = i3477[0]
  i3476.m_LigatureGlyphID = i3477[1]
  return i3476
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i3480 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i3481 = data
  i3480.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i3481[0], i3480.m_FirstAdjustmentRecord)
  i3480.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i3481[1], i3480.m_SecondAdjustmentRecord)
  i3480.m_FeatureLookupFlags = i3481[2]
  return i3480
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i3484 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i3485 = data
  i3484.m_BaseGlyphID = i3485[0]
  i3484.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i3485[1], i3484.m_BaseGlyphAnchorPoint)
  i3484.m_MarkGlyphID = i3485[2]
  i3484.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i3485[3], i3484.m_MarkPositionAdjustment)
  return i3484
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i3488 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i3489 = data
  i3488.m_BaseMarkGlyphID = i3489[0]
  i3488.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i3489[1], i3488.m_BaseMarkGlyphAnchorPoint)
  i3488.m_CombiningMarkGlyphID = i3489[2]
  i3488.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i3489[3], i3488.m_CombiningMarkPositionAdjustment)
  return i3488
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i3494 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i3495 = data
  request.r(i3495[0], i3495[1], 0, i3494, 'regularTypeface')
  request.r(i3495[2], i3495[3], 0, i3494, 'italicTypeface')
  return i3494
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i3496 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i3497 = data
  i3496.Name = i3497[0]
  i3496.PointSize = i3497[1]
  i3496.Scale = i3497[2]
  i3496.CharacterCount = i3497[3]
  i3496.LineHeight = i3497[4]
  i3496.Baseline = i3497[5]
  i3496.Ascender = i3497[6]
  i3496.CapHeight = i3497[7]
  i3496.Descender = i3497[8]
  i3496.CenterLine = i3497[9]
  i3496.SuperscriptOffset = i3497[10]
  i3496.SubscriptOffset = i3497[11]
  i3496.SubSize = i3497[12]
  i3496.Underline = i3497[13]
  i3496.UnderlineThickness = i3497[14]
  i3496.strikethrough = i3497[15]
  i3496.strikethroughThickness = i3497[16]
  i3496.TabWidth = i3497[17]
  i3496.Padding = i3497[18]
  i3496.AtlasWidth = i3497[19]
  i3496.AtlasHeight = i3497[20]
  return i3496
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i3500 = root || request.c( 'TMPro.TMP_Glyph' )
  var i3501 = data
  i3500.id = i3501[0]
  i3500.x = i3501[1]
  i3500.y = i3501[2]
  i3500.width = i3501[3]
  i3500.height = i3501[4]
  i3500.xOffset = i3501[5]
  i3500.yOffset = i3501[6]
  i3500.xAdvance = i3501[7]
  i3500.scale = i3501[8]
  return i3500
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i3502 = root || request.c( 'TMPro.KerningTable' )
  var i3503 = data
  var i3505 = i3503[0]
  var i3504 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i3505.length; i += 1) {
    i3504.add(request.d('TMPro.KerningPair', i3505[i + 0]));
  }
  i3502.kerningPairs = i3504
  return i3502
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i3508 = root || request.c( 'TMPro.KerningPair' )
  var i3509 = data
  i3508.xOffset = i3509[0]
  i3508.m_FirstGlyph = i3509[1]
  i3508.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i3509[2], i3508.m_FirstGlyphAdjustments)
  i3508.m_SecondGlyph = i3509[3]
  i3508.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i3509[4], i3508.m_SecondGlyphAdjustments)
  i3508.m_IgnoreSpacingAdjustments = !!i3509[5]
  return i3508
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i3510 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i3511 = data
  i3510.m_FaceIndex = i3511[0]
  i3510.m_FamilyName = i3511[1]
  i3510.m_StyleName = i3511[2]
  i3510.m_PointSize = i3511[3]
  i3510.m_Scale = i3511[4]
  i3510.m_UnitsPerEM = i3511[5]
  i3510.m_LineHeight = i3511[6]
  i3510.m_AscentLine = i3511[7]
  i3510.m_CapLine = i3511[8]
  i3510.m_MeanLine = i3511[9]
  i3510.m_Baseline = i3511[10]
  i3510.m_DescentLine = i3511[11]
  i3510.m_SuperscriptOffset = i3511[12]
  i3510.m_SuperscriptSize = i3511[13]
  i3510.m_SubscriptOffset = i3511[14]
  i3510.m_SubscriptSize = i3511[15]
  i3510.m_UnderlineOffset = i3511[16]
  i3510.m_UnderlineThickness = i3511[17]
  i3510.m_StrikethroughOffset = i3511[18]
  i3510.m_StrikethroughThickness = i3511[19]
  i3510.m_TabWidth = i3511[20]
  return i3510
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i3512 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i3513 = data
  var i3515 = i3513[0]
  var i3514 = []
  for(var i = 0; i < i3515.length; i += 2) {
  request.r(i3515[i + 0], i3515[i + 1], 2, i3514, '')
  }
  i3512.atlasAssets = i3514
  i3512.scale = i3513[1]
  request.r(i3513[2], i3513[3], 0, i3512, 'skeletonJSON')
  i3512.isUpgradingBlendModeMaterials = !!i3513[4]
  i3512.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i3513[5], i3512.blendModeMaterials)
  var i3517 = i3513[6]
  var i3516 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i3517.length; i += 2) {
  request.r(i3517[i + 0], i3517[i + 1], 1, i3516, '')
  }
  i3512.skeletonDataModifiers = i3516
  var i3519 = i3513[7]
  var i3518 = []
  for(var i = 0; i < i3519.length; i += 1) {
    i3518.push( i3519[i + 0] );
  }
  i3512.fromAnimation = i3518
  var i3521 = i3513[8]
  var i3520 = []
  for(var i = 0; i < i3521.length; i += 1) {
    i3520.push( i3521[i + 0] );
  }
  i3512.toAnimation = i3520
  i3512.duration = i3513[9]
  i3512.defaultMix = i3513[10]
  request.r(i3513[11], i3513[12], 0, i3512, 'controller')
  return i3512
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i3524 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i3525 = data
  i3524.applyAdditiveMaterial = !!i3525[0]
  var i3527 = i3525[1]
  var i3526 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i3527.length; i += 1) {
    i3526.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i3527[i + 0]));
  }
  i3524.additiveMaterials = i3526
  var i3529 = i3525[2]
  var i3528 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i3529.length; i += 1) {
    i3528.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i3529[i + 0]));
  }
  i3524.multiplyMaterials = i3528
  var i3531 = i3525[3]
  var i3530 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i3531.length; i += 1) {
    i3530.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i3531[i + 0]));
  }
  i3524.screenMaterials = i3530
  i3524.requiresBlendModeMaterials = !!i3525[4]
  return i3524
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i3534 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i3535 = data
  i3534.pageName = i3535[0]
  request.r(i3535[1], i3535[2], 0, i3534, 'material')
  return i3534
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i3538 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i3539 = data
  request.r(i3539[0], i3539[1], 0, i3538, 'atlasFile')
  var i3541 = i3539[2]
  var i3540 = []
  for(var i = 0; i < i3541.length; i += 2) {
  request.r(i3541[i + 0], i3541[i + 1], 2, i3540, '')
  }
  i3538.materials = i3540
  i3538.textureLoadingMode = i3539[3]
  request.r(i3539[4], i3539[5], 0, i3538, 'onDemandTextureLoader')
  return i3538
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i3542 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i3543 = data
  i3542.useSafeMode = !!i3543[0]
  i3542.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i3543[1], i3542.safeModeOptions)
  i3542.timeScale = i3543[2]
  i3542.unscaledTimeScale = i3543[3]
  i3542.useSmoothDeltaTime = !!i3543[4]
  i3542.maxSmoothUnscaledTime = i3543[5]
  i3542.rewindCallbackMode = i3543[6]
  i3542.showUnityEditorReport = !!i3543[7]
  i3542.logBehaviour = i3543[8]
  i3542.drawGizmos = !!i3543[9]
  i3542.defaultRecyclable = !!i3543[10]
  i3542.defaultAutoPlay = i3543[11]
  i3542.defaultUpdateType = i3543[12]
  i3542.defaultTimeScaleIndependent = !!i3543[13]
  i3542.defaultEaseType = i3543[14]
  i3542.defaultEaseOvershootOrAmplitude = i3543[15]
  i3542.defaultEasePeriod = i3543[16]
  i3542.defaultAutoKill = !!i3543[17]
  i3542.defaultLoopType = i3543[18]
  i3542.debugMode = !!i3543[19]
  i3542.debugStoreTargetId = !!i3543[20]
  i3542.showPreviewPanel = !!i3543[21]
  i3542.storeSettingsLocation = i3543[22]
  i3542.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i3543[23], i3542.modules)
  i3542.createASMDEF = !!i3543[24]
  i3542.showPlayingTweens = !!i3543[25]
  i3542.showPausedTweens = !!i3543[26]
  return i3542
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i3544 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i3545 = data
  i3544.logBehaviour = i3545[0]
  i3544.nestedTweenFailureBehaviour = i3545[1]
  return i3544
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i3546 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i3547 = data
  i3546.showPanel = !!i3547[0]
  i3546.audioEnabled = !!i3547[1]
  i3546.physicsEnabled = !!i3547[2]
  i3546.physics2DEnabled = !!i3547[3]
  i3546.spriteEnabled = !!i3547[4]
  i3546.uiEnabled = !!i3547[5]
  i3546.uiToolkitEnabled = !!i3547[6]
  i3546.textMeshProEnabled = !!i3547[7]
  i3546.tk2DEnabled = !!i3547[8]
  i3546.deAudioEnabled = !!i3547[9]
  i3546.deUnityExtendedEnabled = !!i3547[10]
  i3546.epoOutlineEnabled = !!i3547[11]
  return i3546
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i3548 = root || request.c( 'TMPro.TMP_Settings' )
  var i3549 = data
  i3548.assetVersion = i3549[0]
  i3548.m_TextWrappingMode = i3549[1]
  i3548.m_enableKerning = !!i3549[2]
  var i3551 = i3549[3]
  var i3550 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i3551.length; i += 1) {
    i3550.add(i3551[i + 0]);
  }
  i3548.m_ActiveFontFeatures = i3550
  i3548.m_enableExtraPadding = !!i3549[4]
  i3548.m_enableTintAllSprites = !!i3549[5]
  i3548.m_enableParseEscapeCharacters = !!i3549[6]
  i3548.m_EnableRaycastTarget = !!i3549[7]
  i3548.m_GetFontFeaturesAtRuntime = !!i3549[8]
  i3548.m_missingGlyphCharacter = i3549[9]
  i3548.m_ClearDynamicDataOnBuild = !!i3549[10]
  i3548.m_warningsDisabled = !!i3549[11]
  request.r(i3549[12], i3549[13], 0, i3548, 'm_defaultFontAsset')
  i3548.m_defaultFontAssetPath = i3549[14]
  i3548.m_defaultFontSize = i3549[15]
  i3548.m_defaultAutoSizeMinRatio = i3549[16]
  i3548.m_defaultAutoSizeMaxRatio = i3549[17]
  i3548.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i3549[18], i3549[19] )
  i3548.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i3549[20], i3549[21] )
  i3548.m_autoSizeTextContainer = !!i3549[22]
  i3548.m_IsTextObjectScaleStatic = !!i3549[23]
  var i3553 = i3549[24]
  var i3552 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i3553.length; i += 2) {
  request.r(i3553[i + 0], i3553[i + 1], 1, i3552, '')
  }
  i3548.m_fallbackFontAssets = i3552
  i3548.m_matchMaterialPreset = !!i3549[25]
  i3548.m_HideSubTextObjects = !!i3549[26]
  request.r(i3549[27], i3549[28], 0, i3548, 'm_defaultSpriteAsset')
  i3548.m_defaultSpriteAssetPath = i3549[29]
  i3548.m_enableEmojiSupport = !!i3549[30]
  i3548.m_MissingCharacterSpriteUnicode = i3549[31]
  var i3555 = i3549[32]
  var i3554 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i3555.length; i += 2) {
  request.r(i3555[i + 0], i3555[i + 1], 1, i3554, '')
  }
  i3548.m_EmojiFallbackTextAssets = i3554
  i3548.m_defaultColorGradientPresetsPath = i3549[33]
  request.r(i3549[34], i3549[35], 0, i3548, 'm_defaultStyleSheet')
  i3548.m_StyleSheetsResourcePath = i3549[36]
  request.r(i3549[37], i3549[38], 0, i3548, 'm_leadingCharacters')
  request.r(i3549[39], i3549[40], 0, i3548, 'm_followingCharacters')
  i3548.m_UseModernHangulLineBreakingRules = !!i3549[41]
  return i3548
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i3558 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i3559 = data
  i3558.m_GlyphIndex = i3559[0]
  i3558.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i3559[1], i3558.m_GlyphValueRecord)
  return i3558
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i3560 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i3561 = data
  i3560.m_XPlacement = i3561[0]
  i3560.m_YPlacement = i3561[1]
  i3560.m_XAdvance = i3561[2]
  i3560.m_YAdvance = i3561[3]
  return i3560
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i3562 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i3563 = data
  request.r(i3563[0], i3563[1], 0, i3562, 'spriteSheet')
  var i3565 = i3563[2]
  var i3564 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i3565.length; i += 1) {
    i3564.add(request.d('TMPro.TMP_Sprite', i3565[i + 0]));
  }
  i3562.spriteInfoList = i3564
  var i3567 = i3563[3]
  var i3566 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i3567.length; i += 2) {
  request.r(i3567[i + 0], i3567[i + 1], 1, i3566, '')
  }
  i3562.fallbackSpriteAssets = i3566
  var i3569 = i3563[4]
  var i3568 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i3569.length; i += 1) {
    i3568.add(request.d('TMPro.TMP_SpriteCharacter', i3569[i + 0]));
  }
  i3562.m_SpriteCharacterTable = i3568
  var i3571 = i3563[5]
  var i3570 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i3571.length; i += 1) {
    i3570.add(request.d('TMPro.TMP_SpriteGlyph', i3571[i + 0]));
  }
  i3562.m_GlyphTable = i3570
  i3562.m_Version = i3563[6]
  i3562.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i3563[7], i3562.m_FaceInfo)
  request.r(i3563[8], i3563[9], 0, i3562, 'm_Material')
  return i3562
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i3574 = root || request.c( 'TMPro.TMP_Sprite' )
  var i3575 = data
  i3574.name = i3575[0]
  i3574.hashCode = i3575[1]
  i3574.unicode = i3575[2]
  i3574.pivot = new pc.Vec2( i3575[3], i3575[4] )
  request.r(i3575[5], i3575[6], 0, i3574, 'sprite')
  i3574.id = i3575[7]
  i3574.x = i3575[8]
  i3574.y = i3575[9]
  i3574.width = i3575[10]
  i3574.height = i3575[11]
  i3574.xOffset = i3575[12]
  i3574.yOffset = i3575[13]
  i3574.xAdvance = i3575[14]
  i3574.scale = i3575[15]
  return i3574
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i3580 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i3581 = data
  i3580.m_Name = i3581[0]
  i3580.m_ElementType = i3581[1]
  i3580.m_Unicode = i3581[2]
  i3580.m_GlyphIndex = i3581[3]
  i3580.m_Scale = i3581[4]
  return i3580
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i3584 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i3585 = data
  request.r(i3585[0], i3585[1], 0, i3584, 'sprite')
  i3584.m_Index = i3585[2]
  i3584.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i3585[3], i3584.m_Metrics)
  i3584.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i3585[4], i3584.m_GlyphRect)
  i3584.m_Scale = i3585[5]
  i3584.m_AtlasIndex = i3585[6]
  i3584.m_ClassDefinitionType = i3585[7]
  return i3584
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i3586 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i3587 = data
  var i3589 = i3587[0]
  var i3588 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i3589.length; i += 1) {
    i3588.add(request.d('TMPro.TMP_Style', i3589[i + 0]));
  }
  i3586.m_StyleList = i3588
  return i3586
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i3592 = root || request.c( 'TMPro.TMP_Style' )
  var i3593 = data
  i3592.m_Name = i3593[0]
  i3592.m_HashCode = i3593[1]
  i3592.m_OpeningDefinition = i3593[2]
  i3592.m_ClosingDefinition = i3593[3]
  i3592.m_OpeningTagArray = i3593[4]
  i3592.m_ClosingTagArray = i3593[5]
  return i3592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i3594 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i3595 = data
  var i3597 = i3595[0]
  var i3596 = []
  for(var i = 0; i < i3597.length; i += 1) {
    i3596.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i3597[i + 0]) );
  }
  i3594.files = i3596
  i3594.componentToPrefabIds = i3595[1]
  return i3594
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i3600 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i3601 = data
  i3600.path = i3601[0]
  request.r(i3601[1], i3601[2], 0, i3600, 'unityObject')
  return i3600
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i3602 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i3603 = data
  var i3605 = i3603[0]
  var i3604 = []
  for(var i = 0; i < i3605.length; i += 1) {
    i3604.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i3605[i + 0]) );
  }
  i3602.scriptsExecutionOrder = i3604
  var i3607 = i3603[1]
  var i3606 = []
  for(var i = 0; i < i3607.length; i += 1) {
    i3606.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i3607[i + 0]) );
  }
  i3602.sortingLayers = i3606
  var i3609 = i3603[2]
  var i3608 = []
  for(var i = 0; i < i3609.length; i += 1) {
    i3608.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i3609[i + 0]) );
  }
  i3602.cullingLayers = i3608
  i3602.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i3603[3], i3602.timeSettings)
  i3602.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i3603[4], i3602.physicsSettings)
  i3602.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i3603[5], i3602.physics2DSettings)
  i3602.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i3603[6], i3602.qualitySettings)
  i3602.enableRealtimeShadows = !!i3603[7]
  i3602.enableAutoInstancing = !!i3603[8]
  i3602.enableStaticBatching = !!i3603[9]
  i3602.enableDynamicBatching = !!i3603[10]
  i3602.usePreservativeDynamicBatching = !!i3603[11]
  i3602.lightmapEncodingQuality = i3603[12]
  i3602.desiredColorSpace = i3603[13]
  var i3611 = i3603[14]
  var i3610 = []
  for(var i = 0; i < i3611.length; i += 1) {
    i3610.push( i3611[i + 0] );
  }
  i3602.allTags = i3610
  return i3602
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i3614 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i3615 = data
  i3614.name = i3615[0]
  i3614.value = i3615[1]
  return i3614
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i3618 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i3619 = data
  i3618.id = i3619[0]
  i3618.name = i3619[1]
  i3618.value = i3619[2]
  return i3618
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i3622 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i3623 = data
  i3622.id = i3623[0]
  i3622.name = i3623[1]
  return i3622
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i3624 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i3625 = data
  i3624.fixedDeltaTime = i3625[0]
  i3624.maximumDeltaTime = i3625[1]
  i3624.timeScale = i3625[2]
  i3624.maximumParticleTimestep = i3625[3]
  return i3624
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i3626 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i3627 = data
  i3626.gravity = new pc.Vec3( i3627[0], i3627[1], i3627[2] )
  i3626.defaultSolverIterations = i3627[3]
  i3626.bounceThreshold = i3627[4]
  i3626.autoSyncTransforms = !!i3627[5]
  i3626.autoSimulation = !!i3627[6]
  var i3629 = i3627[7]
  var i3628 = []
  for(var i = 0; i < i3629.length; i += 1) {
    i3628.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i3629[i + 0]) );
  }
  i3626.collisionMatrix = i3628
  return i3626
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i3632 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i3633 = data
  i3632.enabled = !!i3633[0]
  i3632.layerId = i3633[1]
  i3632.otherLayerId = i3633[2]
  return i3632
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i3634 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i3635 = data
  request.r(i3635[0], i3635[1], 0, i3634, 'material')
  i3634.gravity = new pc.Vec2( i3635[2], i3635[3] )
  i3634.positionIterations = i3635[4]
  i3634.velocityIterations = i3635[5]
  i3634.velocityThreshold = i3635[6]
  i3634.maxLinearCorrection = i3635[7]
  i3634.maxAngularCorrection = i3635[8]
  i3634.maxTranslationSpeed = i3635[9]
  i3634.maxRotationSpeed = i3635[10]
  i3634.baumgarteScale = i3635[11]
  i3634.baumgarteTOIScale = i3635[12]
  i3634.timeToSleep = i3635[13]
  i3634.linearSleepTolerance = i3635[14]
  i3634.angularSleepTolerance = i3635[15]
  i3634.defaultContactOffset = i3635[16]
  i3634.autoSimulation = !!i3635[17]
  i3634.queriesHitTriggers = !!i3635[18]
  i3634.queriesStartInColliders = !!i3635[19]
  i3634.callbacksOnDisable = !!i3635[20]
  i3634.reuseCollisionCallbacks = !!i3635[21]
  i3634.autoSyncTransforms = !!i3635[22]
  var i3637 = i3635[23]
  var i3636 = []
  for(var i = 0; i < i3637.length; i += 1) {
    i3636.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i3637[i + 0]) );
  }
  i3634.collisionMatrix = i3636
  return i3634
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i3640 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i3641 = data
  i3640.enabled = !!i3641[0]
  i3640.layerId = i3641[1]
  i3640.otherLayerId = i3641[2]
  return i3640
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i3642 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i3643 = data
  var i3645 = i3643[0]
  var i3644 = []
  for(var i = 0; i < i3645.length; i += 1) {
    i3644.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i3645[i + 0]) );
  }
  i3642.qualityLevels = i3644
  var i3647 = i3643[1]
  var i3646 = []
  for(var i = 0; i < i3647.length; i += 1) {
    i3646.push( i3647[i + 0] );
  }
  i3642.names = i3646
  i3642.shadows = i3643[2]
  i3642.anisotropicFiltering = i3643[3]
  i3642.antiAliasing = i3643[4]
  i3642.lodBias = i3643[5]
  i3642.shadowCascades = i3643[6]
  i3642.shadowDistance = i3643[7]
  i3642.shadowmaskMode = i3643[8]
  i3642.shadowProjection = i3643[9]
  i3642.shadowResolution = i3643[10]
  i3642.softParticles = !!i3643[11]
  i3642.softVegetation = !!i3643[12]
  i3642.activeColorSpace = i3643[13]
  i3642.desiredColorSpace = i3643[14]
  i3642.masterTextureLimit = i3643[15]
  i3642.maxQueuedFrames = i3643[16]
  i3642.particleRaycastBudget = i3643[17]
  i3642.pixelLightCount = i3643[18]
  i3642.realtimeReflectionProbes = !!i3643[19]
  i3642.shadowCascade2Split = i3643[20]
  i3642.shadowCascade4Split = new pc.Vec3( i3643[21], i3643[22], i3643[23] )
  i3642.streamingMipmapsActive = !!i3643[24]
  i3642.vSyncCount = i3643[25]
  i3642.asyncUploadBufferSize = i3643[26]
  i3642.asyncUploadTimeSlice = i3643[27]
  i3642.billboardsFaceCameraPosition = !!i3643[28]
  i3642.shadowNearPlaneOffset = i3643[29]
  i3642.streamingMipmapsMemoryBudget = i3643[30]
  i3642.maximumLODLevel = i3643[31]
  i3642.streamingMipmapsAddAllCameras = !!i3643[32]
  i3642.streamingMipmapsMaxLevelReduction = i3643[33]
  i3642.streamingMipmapsRenderersPerFrame = i3643[34]
  i3642.resolutionScalingFixedDPIFactor = i3643[35]
  i3642.streamingMipmapsMaxFileIORequests = i3643[36]
  i3642.currentQualityLevel = i3643[37]
  return i3642
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i3652 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i3653 = data
  i3652.weight = i3653[0]
  i3652.vertices = i3653[1]
  i3652.normals = i3653[2]
  i3652.tangents = i3653[3]
  return i3652
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i3654 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i3655 = data
  i3654.m_XCoordinate = i3655[0]
  i3654.m_YCoordinate = i3655[1]
  return i3654
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i3656 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i3657 = data
  i3656.m_XPositionAdjustment = i3657[0]
  i3656.m_YPositionAdjustment = i3657[1]
  return i3656
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i3658 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i3659 = data
  i3658.xPlacement = i3659[0]
  i3658.yPlacement = i3659[1]
  i3658.xAdvance = i3659[2]
  i3658.yAdvance = i3659[3]
  return i3658
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

Deserializers.requiredComponents = {"45":[46],"47":[46],"48":[46],"49":[46],"50":[46],"51":[46],"52":[53],"54":[2],"55":[56],"57":[56],"58":[56],"59":[56],"60":[56],"61":[56],"62":[63],"64":[63],"65":[63],"66":[63],"67":[63],"68":[63],"69":[63],"70":[63],"71":[63],"72":[63],"73":[63],"74":[63],"75":[63],"76":[2],"77":[78],"79":[80],"81":[80],"5":[4],"28":[22],"30":[4],"82":[83],"84":[4],"85":[17,4],"86":[78],"25":[17,4],"87":[88,78],"89":[78],"90":[78,91],"92":[56],"93":[63],"94":[83],"95":[96],"97":[98],"99":[36],"100":[5],"101":[4],"102":[78,4],"16":[4,17],"103":[4],"104":[17,4],"105":[78],"106":[17,4],"107":[4],"108":[109],"110":[109],"111":[109],"112":[4],"113":[4],"8":[5],"13":[17,4],"114":[4],"7":[5],"115":[4],"116":[4],"32":[4],"117":[4],"118":[4],"119":[4],"120":[4],"21":[4],"121":[4],"122":[17,4],"123":[4],"124":[4],"125":[4],"126":[4],"127":[17,4],"128":[4],"129":[36],"130":[36],"37":[36],"131":[36],"132":[2],"133":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.MonoBehaviour","Playable.GameManager","UnityEngine.AudioClip","UnityEngine.UI.Button","UnityEngine.UI.Image","UnityEngine.GameObject","UnityEngine.ParticleSystem","TMPro.TextMeshProUGUI","UnityEngine.CanvasRenderer","TMPro.TMP_FontAsset","UnityEngine.Material","UnityEngine.Sprite","UnityEngine.UI.Mask","UnityEngine.AudioSource","GameController","Target","Spine.Unity.SkeletonGraphic","Spine.Unity.SkeletonDataAsset","Playable.Window","SpineEventSoundPlayer","Girl","Item","UnityEngine.CanvasGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.ParticleSystemRenderer","UnityEngine.Mesh","Playable.AudioManager","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.Font","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonSubmeshGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonRenderer","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.InputSystem.UI.InputSystemUIInputModule","UnityEngine.InputSystem.UI.TrackedDeviceRaycaster","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "PA_BEQ";

Deserializers.lunaInitializationTime = "08/04/2026 10:21:04";

Deserializers.lunaDaysRunning = "66.0";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2610_HuyNQ_BTNS_V03_NgocBTU";

Deserializers.lunaAppID = "43267";

Deserializers.projectId = "2908ef2555f4afa4ab6241b85cbb2f84";

Deserializers.packagesInfo = "com.unity.inputsystem: 1.14.2\ncom.unity.timeline: 1.8.13\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "False";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1854";

Deserializers.runtimeAnalysisExcludedMethodsCount = "5197";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, physics2d, prefabs, mecanim-wasm";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.DefaultCompany.PA-BEQ";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "5c4a6b8e-7e48-46fb-8895-01b766d65a1e";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEditor","Recorder","RecorderWindow","RuntimeInit"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["DG","Tweening","DOTween","RuntimeOnLoad"],["Unity","VisualScripting","GraphReference","ResetStaticsOnLoad"],["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["Unity","VisualScripting","Dependencies","NCalc","Expression","ResetStaticsOnLoad"],["Unity","VisualScripting","Flow","ResetStaticsOnLoad"],["Unity","VisualScripting","GraphInstances","ResetStaticsOnLoad"],["Unity","VisualScripting","RuntimeCodebase","ResetStaticsOnLoad"],["Unity","VisualScripting","EventBus","ResetStaticsOnLoad"],["Unity","VisualScripting","FullSerializer","fsMetaType","ResetStaticsOnLoad"],["Unity","VisualScripting","Ensure","ResetStaticsOnLoad"],["Unity","VisualScripting","UnityThread","ResetStaticsOnLoad"],["Unity","VisualScripting","Recursion","ResetStaticsOnLoad"],["Unity","VisualScripting","FullSerializer","fsSerializer","ResetStaticsOnLoad"],["Unity","VisualScripting","SavedVariables","ResetStaticsOnLoad"],["Unity","VisualScripting","FullSerializer","fsResult","ResetStaticsOnLoad"],["Unity","VisualScripting","ApplicationVariables","ResetStaticsOnLoad"],["Unity","VisualScripting","MessageListener","ResetStaticsOnLoad"],["Unity","VisualScripting","Serialization","ResetStaticsOnLoad"],["Unity","VisualScripting","FullSerializer","fsAotCompilationManager","ResetStaticsOnLoad"],["Unity","VisualScripting","FullSerializer","fsGlobalConfig","ResetStaticsOnLoad"],["Unity","VisualScripting","ReferenceCollector","ResetStaticsOnLoad"],["Unity","VisualScripting","OptimizedReflection","ResetStaticsOnLoad"],["Unity","VisualScripting","EditorTimeBinding","ResetStaticsOnLoad"],["Unity","VisualScripting","ProfilingUtility","ResetStaticsOnLoad"],["Unity","VisualScripting","FullSerializer","Internal","fsPortableReflection","ResetStaticsOnLoad"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"],["UnityEngine","InputSystem","Plugins","InputForUI","InputSystemProvider","Bootstrap"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"],["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

