var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i350 = root || request.c( 'UnityEngine.JointSpring' )
  var i351 = data
  i350.spring = i351[0]
  i350.damper = i351[1]
  i350.targetPosition = i351[2]
  return i350
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i352 = root || request.c( 'UnityEngine.JointMotor' )
  var i353 = data
  i352.m_TargetVelocity = i353[0]
  i352.m_Force = i353[1]
  i352.m_FreeSpin = i353[2]
  return i352
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i354 = root || request.c( 'UnityEngine.JointLimits' )
  var i355 = data
  i354.m_Min = i355[0]
  i354.m_Max = i355[1]
  i354.m_Bounciness = i355[2]
  i354.m_BounceMinVelocity = i355[3]
  i354.m_ContactDistance = i355[4]
  i354.minBounce = i355[5]
  i354.maxBounce = i355[6]
  return i354
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i356 = root || request.c( 'UnityEngine.JointDrive' )
  var i357 = data
  i356.m_PositionSpring = i357[0]
  i356.m_PositionDamper = i357[1]
  i356.m_MaximumForce = i357[2]
  i356.m_UseAcceleration = i357[3]
  return i356
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i358 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i359 = data
  i358.m_Spring = i359[0]
  i358.m_Damper = i359[1]
  return i358
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i360 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i361 = data
  i360.m_Limit = i361[0]
  i360.m_Bounciness = i361[1]
  i360.m_ContactDistance = i361[2]
  return i360
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i362 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i363 = data
  i362.m_ExtremumSlip = i363[0]
  i362.m_ExtremumValue = i363[1]
  i362.m_AsymptoteSlip = i363[2]
  i362.m_AsymptoteValue = i363[3]
  i362.m_Stiffness = i363[4]
  return i362
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i364 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i365 = data
  i364.m_LowerAngle = i365[0]
  i364.m_UpperAngle = i365[1]
  return i364
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i366 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i367 = data
  i366.m_MotorSpeed = i367[0]
  i366.m_MaximumMotorTorque = i367[1]
  return i366
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i368 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i369 = data
  i368.m_DampingRatio = i369[0]
  i368.m_Frequency = i369[1]
  i368.m_Angle = i369[2]
  return i368
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i370 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i371 = data
  i370.m_LowerTranslation = i371[0]
  i370.m_UpperTranslation = i371[1]
  return i370
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i372 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i373 = data
  i372.name = i373[0]
  i372.width = i373[1]
  i372.height = i373[2]
  i372.mipmapCount = i373[3]
  i372.anisoLevel = i373[4]
  i372.filterMode = i373[5]
  i372.hdr = !!i373[6]
  i372.format = i373[7]
  i372.wrapMode = i373[8]
  i372.alphaIsTransparency = !!i373[9]
  i372.alphaSource = i373[10]
  i372.graphicsFormat = i373[11]
  i372.sRGBTexture = !!i373[12]
  i372.desiredColorSpace = i373[13]
  i372.wrapU = i373[14]
  i372.wrapV = i373[15]
  return i372
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i374 = root || new pc.UnityMaterial()
  var i375 = data
  i374.name = i375[0]
  request.r(i375[1], i375[2], 0, i374, 'shader')
  i374.renderQueue = i375[3]
  i374.enableInstancing = !!i375[4]
  var i377 = i375[5]
  var i376 = []
  for(var i = 0; i < i377.length; i += 1) {
    i376.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i377[i + 0]) );
  }
  i374.floatParameters = i376
  var i379 = i375[6]
  var i378 = []
  for(var i = 0; i < i379.length; i += 1) {
    i378.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i379[i + 0]) );
  }
  i374.colorParameters = i378
  var i381 = i375[7]
  var i380 = []
  for(var i = 0; i < i381.length; i += 1) {
    i380.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i381[i + 0]) );
  }
  i374.vectorParameters = i380
  var i383 = i375[8]
  var i382 = []
  for(var i = 0; i < i383.length; i += 1) {
    i382.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i383[i + 0]) );
  }
  i374.textureParameters = i382
  var i385 = i375[9]
  var i384 = []
  for(var i = 0; i < i385.length; i += 1) {
    i384.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i385[i + 0]) );
  }
  i374.materialFlags = i384
  return i374
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i388 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i389 = data
  i388.name = i389[0]
  i388.value = i389[1]
  return i388
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i392 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i393 = data
  i392.name = i393[0]
  i392.value = new pc.Color(i393[1], i393[2], i393[3], i393[4])
  return i392
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i396 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i397 = data
  i396.name = i397[0]
  i396.value = new pc.Vec4( i397[1], i397[2], i397[3], i397[4] )
  return i396
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i400 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i401 = data
  i400.name = i401[0]
  request.r(i401[1], i401[2], 0, i400, 'value')
  return i400
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i404 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i405 = data
  i404.name = i405[0]
  i404.enabled = !!i405[1]
  return i404
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i406 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i407 = data
  i406.name = i407[0]
  i406.index = i407[1]
  i406.startup = !!i407[2]
  return i406
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i408 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i409 = data
  i408.aspect = i409[0]
  i408.orthographic = !!i409[1]
  i408.orthographicSize = i409[2]
  i408.backgroundColor = new pc.Color(i409[3], i409[4], i409[5], i409[6])
  i408.nearClipPlane = i409[7]
  i408.farClipPlane = i409[8]
  i408.fieldOfView = i409[9]
  i408.depth = i409[10]
  i408.clearFlags = i409[11]
  i408.cullingMask = i409[12]
  i408.rect = i409[13]
  request.r(i409[14], i409[15], 0, i408, 'targetTexture')
  i408.usePhysicalProperties = !!i409[16]
  i408.focalLength = i409[17]
  i408.sensorSize = new pc.Vec2( i409[18], i409[19] )
  i408.lensShift = new pc.Vec2( i409[20], i409[21] )
  i408.gateFit = i409[22]
  i408.commandBufferCount = i409[23]
  i408.cameraType = i409[24]
  i408.enabled = !!i409[25]
  return i408
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i410 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i411 = data
  i410.name = i411[0]
  i410.tagId = i411[1]
  i410.enabled = !!i411[2]
  i410.isStatic = !!i411[3]
  i410.layer = i411[4]
  return i410
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i412 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i413 = data
  request.r(i413[0], i413[1], 0, i412, 'm_FirstSelected')
  i412.m_sendNavigationEvents = !!i413[2]
  i412.m_DragThreshold = i413[3]
  return i412
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i414 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i415 = data
  i414.m_HorizontalAxis = i415[0]
  i414.m_VerticalAxis = i415[1]
  i414.m_SubmitButton = i415[2]
  i414.m_CancelButton = i415[3]
  i414.m_InputActionsPerSecond = i415[4]
  i414.m_RepeatDelay = i415[5]
  i414.m_ForceModuleActive = !!i415[6]
  i414.m_SendPointerHoverToParent = !!i415[7]
  return i414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i416 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i417 = data
  i416.pivot = new pc.Vec2( i417[0], i417[1] )
  i416.anchorMin = new pc.Vec2( i417[2], i417[3] )
  i416.anchorMax = new pc.Vec2( i417[4], i417[5] )
  i416.sizeDelta = new pc.Vec2( i417[6], i417[7] )
  i416.anchoredPosition3D = new pc.Vec3( i417[8], i417[9], i417[10] )
  i416.rotation = new pc.Quat(i417[11], i417[12], i417[13], i417[14])
  i416.scale = new pc.Vec3( i417[15], i417[16], i417[17] )
  return i416
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i418 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i419 = data
  i418.planeDistance = i419[0]
  i418.referencePixelsPerUnit = i419[1]
  i418.isFallbackOverlay = !!i419[2]
  i418.renderMode = i419[3]
  i418.renderOrder = i419[4]
  i418.sortingLayerName = i419[5]
  i418.sortingOrder = i419[6]
  i418.scaleFactor = i419[7]
  request.r(i419[8], i419[9], 0, i418, 'worldCamera')
  i418.overrideSorting = !!i419[10]
  i418.pixelPerfect = !!i419[11]
  i418.targetDisplay = i419[12]
  i418.overridePixelPerfect = !!i419[13]
  i418.enabled = !!i419[14]
  return i418
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i420 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i421 = data
  i420.m_UiScaleMode = i421[0]
  i420.m_ReferencePixelsPerUnit = i421[1]
  i420.m_ScaleFactor = i421[2]
  i420.m_ReferenceResolution = new pc.Vec2( i421[3], i421[4] )
  i420.m_ScreenMatchMode = i421[5]
  i420.m_MatchWidthOrHeight = i421[6]
  i420.m_PhysicalUnit = i421[7]
  i420.m_FallbackScreenDPI = i421[8]
  i420.m_DefaultSpriteDPI = i421[9]
  i420.m_DynamicPixelsPerUnit = i421[10]
  i420.m_PresetInfoIsWorld = !!i421[11]
  return i420
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i422 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i423 = data
  i422.m_IgnoreReversedGraphics = !!i423[0]
  i422.m_BlockingObjects = i423[1]
  i422.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i423[2] )
  return i422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i424 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i425 = data
  i424.cullTransparentMesh = !!i425[0]
  return i424
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i426 = root || request.c( 'UnityEngine.UI.Image' )
  var i427 = data
  request.r(i427[0], i427[1], 0, i426, 'm_Sprite')
  i426.m_Type = i427[2]
  i426.m_PreserveAspect = !!i427[3]
  i426.m_FillCenter = !!i427[4]
  i426.m_FillMethod = i427[5]
  i426.m_FillAmount = i427[6]
  i426.m_FillClockwise = !!i427[7]
  i426.m_FillOrigin = i427[8]
  i426.m_UseSpriteMesh = !!i427[9]
  i426.m_PixelsPerUnitMultiplier = i427[10]
  request.r(i427[11], i427[12], 0, i426, 'm_Material')
  i426.m_Maskable = !!i427[13]
  i426.m_Color = new pc.Color(i427[14], i427[15], i427[16], i427[17])
  i426.m_RaycastTarget = !!i427[18]
  i426.m_RaycastPadding = new pc.Vec4( i427[19], i427[20], i427[21], i427[22] )
  return i426
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i428 = root || request.c( 'UnityEngine.UI.Text' )
  var i429 = data
  i428.m_FontData = request.d('UnityEngine.UI.FontData', i429[0], i428.m_FontData)
  i428.m_Text = i429[1]
  request.r(i429[2], i429[3], 0, i428, 'm_Material')
  i428.m_Maskable = !!i429[4]
  i428.m_Color = new pc.Color(i429[5], i429[6], i429[7], i429[8])
  i428.m_RaycastTarget = !!i429[9]
  i428.m_RaycastPadding = new pc.Vec4( i429[10], i429[11], i429[12], i429[13] )
  return i428
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i430 = root || request.c( 'UnityEngine.UI.FontData' )
  var i431 = data
  request.r(i431[0], i431[1], 0, i430, 'm_Font')
  i430.m_FontSize = i431[2]
  i430.m_FontStyle = i431[3]
  i430.m_BestFit = !!i431[4]
  i430.m_MinSize = i431[5]
  i430.m_MaxSize = i431[6]
  i430.m_Alignment = i431[7]
  i430.m_AlignByGeometry = !!i431[8]
  i430.m_RichText = !!i431[9]
  i430.m_HorizontalOverflow = i431[10]
  i430.m_VerticalOverflow = i431[11]
  i430.m_LineSpacing = i431[12]
  return i430
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i432 = root || request.c( 'UnityEngine.UI.Slider' )
  var i433 = data
  request.r(i433[0], i433[1], 0, i432, 'm_FillRect')
  request.r(i433[2], i433[3], 0, i432, 'm_HandleRect')
  i432.m_Direction = i433[4]
  i432.m_MinValue = i433[5]
  i432.m_MaxValue = i433[6]
  i432.m_WholeNumbers = !!i433[7]
  i432.m_Value = i433[8]
  i432.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i433[9], i432.m_OnValueChanged)
  i432.m_Navigation = request.d('UnityEngine.UI.Navigation', i433[10], i432.m_Navigation)
  i432.m_Transition = i433[11]
  i432.m_Colors = request.d('UnityEngine.UI.ColorBlock', i433[12], i432.m_Colors)
  i432.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i433[13], i432.m_SpriteState)
  i432.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i433[14], i432.m_AnimationTriggers)
  i432.m_Interactable = !!i433[15]
  request.r(i433[16], i433[17], 0, i432, 'm_TargetGraphic')
  return i432
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i434 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i435 = data
  i434.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i435[0], i434.m_PersistentCalls)
  return i434
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i436 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i437 = data
  var i439 = i437[0]
  var i438 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i439.length; i += 1) {
    i438.add(request.d('UnityEngine.Events.PersistentCall', i439[i + 0]));
  }
  i436.m_Calls = i438
  return i436
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i442 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i443 = data
  request.r(i443[0], i443[1], 0, i442, 'm_Target')
  i442.m_TargetAssemblyTypeName = i443[2]
  i442.m_MethodName = i443[3]
  i442.m_Mode = i443[4]
  i442.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i443[5], i442.m_Arguments)
  i442.m_CallState = i443[6]
  return i442
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i444 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i445 = data
  i444.m_Mode = i445[0]
  i444.m_WrapAround = !!i445[1]
  request.r(i445[2], i445[3], 0, i444, 'm_SelectOnUp')
  request.r(i445[4], i445[5], 0, i444, 'm_SelectOnDown')
  request.r(i445[6], i445[7], 0, i444, 'm_SelectOnLeft')
  request.r(i445[8], i445[9], 0, i444, 'm_SelectOnRight')
  return i444
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i446 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i447 = data
  i446.m_NormalColor = new pc.Color(i447[0], i447[1], i447[2], i447[3])
  i446.m_HighlightedColor = new pc.Color(i447[4], i447[5], i447[6], i447[7])
  i446.m_PressedColor = new pc.Color(i447[8], i447[9], i447[10], i447[11])
  i446.m_SelectedColor = new pc.Color(i447[12], i447[13], i447[14], i447[15])
  i446.m_DisabledColor = new pc.Color(i447[16], i447[17], i447[18], i447[19])
  i446.m_ColorMultiplier = i447[20]
  i446.m_FadeDuration = i447[21]
  return i446
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i448 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i449 = data
  request.r(i449[0], i449[1], 0, i448, 'm_HighlightedSprite')
  request.r(i449[2], i449[3], 0, i448, 'm_PressedSprite')
  request.r(i449[4], i449[5], 0, i448, 'm_SelectedSprite')
  request.r(i449[6], i449[7], 0, i448, 'm_DisabledSprite')
  return i448
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i450 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i451 = data
  i450.m_NormalTrigger = i451[0]
  i450.m_HighlightedTrigger = i451[1]
  i450.m_PressedTrigger = i451[2]
  i450.m_SelectedTrigger = i451[3]
  i450.m_DisabledTrigger = i451[4]
  return i450
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i452 = root || request.c( 'UnityEngine.UI.Mask' )
  var i453 = data
  i452.m_ShowMaskGraphic = !!i453[0]
  return i452
}

Deserializers["CrushGameController"] = function (request, data, root) {
  var i454 = root || request.c( 'CrushGameController' )
  var i455 = data
  request.r(i455[0], i455[1], 0, i454, 'LevelRoot')
  request.r(i455[2], i455[3], 0, i454, 'DragLayer')
  var i457 = i455[4]
  var i456 = new (System.Collections.Generic.List$1(Bridge.ns('CrushItem')))
  for(var i = 0; i < i457.length; i += 1) {
    i456.add(request.d('CrushItem', i457[i + 0]));
  }
  i454.Items = i456
  i454.ReactLockTime = i455[5]
  i454.ReturnTime = i455[6]
  request.r(i455[7], i455[8], 0, i454, 'Minjun')
  request.r(i455[9], i455[10], 0, i454, 'Lee')
  request.r(i455[11], i455[12], 0, i454, 'SleepyBoy')
  request.r(i455[13], i455[14], 0, i454, 'CurrentStepText')
  request.r(i455[15], i455[16], 0, i454, 'MaxStepText')
  request.r(i455[17], i455[18], 0, i454, 'Slider')
  i454.FillSliderByProgress = !!i455[19]
  request.r(i455[20], i455[21], 0, i454, 'WinFrame')
  request.r(i455[22], i455[23], 0, i454, 'FailFrame')
  i454.FailDelay = i455[24]
  request.r(i455[25], i455[26], 0, i454, 'HintButton')
  request.r(i455[27], i455[28], 0, i454, 'HintCountText')
  i454.HintCount = i455[29]
  request.r(i455[30], i455[31], 0, i454, 'Hand')
  i454.TutorialItemIndex = i455[32]
  request.r(i455[33], i455[34], 0, i454, 'DefaultPickupSfx')
  i454.ComicBlockTime = i455[35]
  i454.ComicChatDelays = i455[36]
  i454.ComicBgFade = i455[37]
  i454.ComicChatPop = i455[38]
  i454.ComicEndDelay = i455[39]
  return i454
}

Deserializers["CrushItem"] = function (request, data, root) {
  var i460 = root || request.c( 'CrushItem' )
  var i461 = data
  i460.Name = i461[0]
  i460.IsTap = !!i461[1]
  request.r(i461[2], i461[3], 0, i460, 'Drag')
  request.r(i461[4], i461[5], 0, i460, 'DragImage')
  request.r(i461[6], i461[7], 0, i460, 'Target')
  request.r(i461[8], i461[9], 0, i460, 'HideWhileDrag')
  request.r(i461[10], i461[11], 0, i460, 'PickupSkeleton')
  i460.PickupAnim = i461[12]
  i460.RestoreAnim = i461[13]
  request.r(i461[14], i461[15], 0, i460, 'SlotSkeleton')
  i460.SlotName = i461[16]
  var i463 = i461[17]
  var i462 = new (System.Collections.Generic.List$1(Bridge.ns('CrushSfx')))
  for(var i = 0; i < i463.length; i += 1) {
    i462.add(request.d('CrushSfx', i463[i + 0]));
  }
  i460.PickupSfx = i462
  i460.MinjunAnim = i461[18]
  i460.MinjunAnimTime = i461[19]
  i460.LeeLaugh = !!i461[20]
  i460.BoyWake = !!i461[21]
  i460.LeeFinalAnim = i461[22]
  var i465 = i461[23]
  var i464 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i465.length; i += 2) {
  request.r(i465[i + 0], i465[i + 1], 1, i464, '')
  }
  i460.EnableOnDone = i464
  var i467 = i461[24]
  var i466 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i467.length; i += 2) {
  request.r(i467[i + 0], i467[i + 1], 1, i466, '')
  }
  i460.DisableOnDone = i466
  var i469 = i461[25]
  var i468 = new (System.Collections.Generic.List$1(Bridge.ns('CrushSfx')))
  for(var i = 0; i < i469.length; i += 1) {
    i468.add(request.d('CrushSfx', i469[i + 0]));
  }
  i460.DoneSfx = i468
  return i460
}

Deserializers["CrushSfx"] = function (request, data, root) {
  var i472 = root || request.c( 'CrushSfx' )
  var i473 = data
  request.r(i473[0], i473[1], 0, i472, 'Clip')
  i472.Delay = i473[2]
  return i472
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i476 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i477 = data
  request.r(i477[0], i477[1], 0, i476, 'skeletonDataAsset')
  request.r(i477[2], i477[3], 0, i476, 'additiveMaterial')
  request.r(i477[4], i477[5], 0, i476, 'multiplyMaterial')
  request.r(i477[6], i477[7], 0, i476, 'screenMaterial')
  i476.forceAdditiveMaterial = !!i477[8]
  i476.initialSkinName = i477[9]
  i476.initialFlipX = !!i477[10]
  i476.initialFlipY = !!i477[11]
  i476.startingAnimation = i477[12]
  i476.startingLoop = !!i477[13]
  i476.timeScale = i477[14]
  i476.freeze = !!i477[15]
  i476.layoutScaleMode = i477[16]
  i476.updateWhenInvisible = i477[17]
  i476.allowMultipleCanvasRenderers = !!i477[18]
  var i479 = i477[19]
  var i478 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i479.length; i += 2) {
  request.r(i479[i + 0], i479[i + 1], 1, i478, '')
  }
  i476.canvasRenderers = i478
  i476.enableSeparatorSlots = !!i477[20]
  i476.updateSeparatorPartLocation = !!i477[21]
  i476.updateSeparatorPartScale = !!i477[22]
  i476.disableMeshAssignmentOnOverride = !!i477[23]
  i476.m_SkeletonColor = new pc.Color(i477[24], i477[25], i477[26], i477[27])
  i476.referenceSize = new pc.Vec2( i477[28], i477[29] )
  i476.pivotOffset = new pc.Vec2( i477[30], i477[31] )
  i476.referenceScale = i477[32]
  i476.layoutScale = i477[33]
  i476.rectTransformSize = new pc.Vec2( i477[34], i477[35] )
  i476.editReferenceRect = !!i477[36]
  var i481 = i477[37]
  var i480 = []
  for(var i = 0; i < i481.length; i += 1) {
    i480.push( i481[i + 0] );
  }
  i476.separatorSlotNames = i480
  var i483 = i477[38]
  var i482 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i483.length; i += 2) {
  request.r(i483[i + 0], i483[i + 1], 1, i482, '')
  }
  i476.separatorParts = i482
  i476.physicsPositionInheritanceFactor = new pc.Vec2( i477[39], i477[40] )
  i476.physicsRotationInheritanceFactor = i477[41]
  request.r(i477[42], i477[43], 0, i476, 'physicsMovementRelativeTo')
  i476.meshGenerator = request.d('Spine.Unity.MeshGenerator', i477[44], i476.meshGenerator)
  i476.updateTiming = i477[45]
  i476.unscaledTime = !!i477[46]
  request.r(i477[47], i477[48], 0, i476, 'm_Material')
  i476.m_Maskable = !!i477[49]
  i476.m_Color = new pc.Color(i477[50], i477[51], i477[52], i477[53])
  i476.m_RaycastTarget = !!i477[54]
  i476.m_RaycastPadding = new pc.Vec4( i477[55], i477[56], i477[57], i477[58] )
  return i476
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i490 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i491 = data
  i490.settings = request.d('Spine.Unity.MeshGenerator+Settings', i491[0], i490.settings)
  return i490
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i492 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i493 = data
  i492.useClipping = !!i493[0]
  i492.zSpacing = i493[1]
  i492.tintBlack = !!i493[2]
  i492.canvasGroupCompatible = !!i493[3]
  i492.pmaVertexColors = !!i493[4]
  i492.addNormals = !!i493[5]
  i492.calculateTangents = !!i493[6]
  i492.immutableTriangles = !!i493[7]
  return i492
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i494 = root || request.c( 'UnityEngine.UI.Button' )
  var i495 = data
  i494.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i495[0], i494.m_OnClick)
  i494.m_Navigation = request.d('UnityEngine.UI.Navigation', i495[1], i494.m_Navigation)
  i494.m_Transition = i495[2]
  i494.m_Colors = request.d('UnityEngine.UI.ColorBlock', i495[3], i494.m_Colors)
  i494.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i495[4], i494.m_SpriteState)
  i494.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i495[5], i494.m_AnimationTriggers)
  i494.m_Interactable = !!i495[6]
  request.r(i495[7], i495[8], 0, i494, 'm_TargetGraphic')
  return i494
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i496 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i497 = data
  i496.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i497[0], i496.m_PersistentCalls)
  return i496
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i498 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i499 = data
  i498.targetIsSelf = !!i499[0]
  request.r(i499[1], i499[2], 0, i498, 'targetGO')
  i498.tweenTargetIsTargetGO = !!i499[3]
  i498.delay = i499[4]
  i498.duration = i499[5]
  i498.easeType = i499[6]
  i498.easeCurve = new pc.AnimationCurve( { keys_flow: i499[7] } )
  i498.loopType = i499[8]
  i498.loops = i499[9]
  i498.id = i499[10]
  i498.isRelative = !!i499[11]
  i498.isFrom = !!i499[12]
  i498.isIndependentUpdate = !!i499[13]
  i498.autoKill = !!i499[14]
  i498.autoGenerate = !!i499[15]
  i498.isActive = !!i499[16]
  i498.isValid = !!i499[17]
  request.r(i499[18], i499[19], 0, i498, 'target')
  i498.animationType = i499[20]
  i498.targetType = i499[21]
  i498.forcedTargetType = i499[22]
  i498.autoPlay = !!i499[23]
  i498.useTargetAsV3 = !!i499[24]
  i498.endValueFloat = i499[25]
  i498.endValueV3 = new pc.Vec3( i499[26], i499[27], i499[28] )
  i498.endValueV2 = new pc.Vec2( i499[29], i499[30] )
  i498.endValueColor = new pc.Color(i499[31], i499[32], i499[33], i499[34])
  i498.endValueString = i499[35]
  i498.endValueRect = UnityEngine.Rect.MinMaxRect(i499[36], i499[37], i499[38], i499[39])
  request.r(i499[40], i499[41], 0, i498, 'endValueTransform')
  i498.optionalBool0 = !!i499[42]
  i498.optionalBool1 = !!i499[43]
  i498.optionalFloat0 = i499[44]
  i498.optionalInt0 = i499[45]
  i498.optionalRotationMode = i499[46]
  i498.optionalScrambleMode = i499[47]
  i498.optionalShakeRandomnessMode = i499[48]
  i498.optionalString = i499[49]
  i498.updateType = i499[50]
  i498.isSpeedBased = !!i499[51]
  i498.hasOnStart = !!i499[52]
  i498.hasOnPlay = !!i499[53]
  i498.hasOnUpdate = !!i499[54]
  i498.hasOnStepComplete = !!i499[55]
  i498.hasOnComplete = !!i499[56]
  i498.hasOnTweenCreated = !!i499[57]
  i498.hasOnRewind = !!i499[58]
  i498.onStart = request.d('UnityEngine.Events.UnityEvent', i499[59], i498.onStart)
  i498.onPlay = request.d('UnityEngine.Events.UnityEvent', i499[60], i498.onPlay)
  i498.onUpdate = request.d('UnityEngine.Events.UnityEvent', i499[61], i498.onUpdate)
  i498.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i499[62], i498.onStepComplete)
  i498.onComplete = request.d('UnityEngine.Events.UnityEvent', i499[63], i498.onComplete)
  i498.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i499[64], i498.onTweenCreated)
  i498.onRewind = request.d('UnityEngine.Events.UnityEvent', i499[65], i498.onRewind)
  return i498
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i500 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i501 = data
  i500.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i501[0], i500.m_PersistentCalls)
  return i500
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i502 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i503 = data
  request.r(i503[0], i503[1], 0, i502, 'clip')
  request.r(i503[2], i503[3], 0, i502, 'outputAudioMixerGroup')
  i502.playOnAwake = !!i503[4]
  i502.loop = !!i503[5]
  i502.time = i503[6]
  i502.volume = i503[7]
  i502.pitch = i503[8]
  i502.enabled = !!i503[9]
  return i502
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i504 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i505 = data
  request.r(i505[0], i505[1], 0, i504, 'm_ObjectArgument')
  i504.m_ObjectArgumentAssemblyTypeName = i505[2]
  i504.m_IntArgument = i505[3]
  i504.m_FloatArgument = i505[4]
  i504.m_StringArgument = i505[5]
  i504.m_BoolArgument = !!i505[6]
  return i504
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i506 = root || request.c( 'LayoutController' )
  var i507 = data
  request.r(i507[0], i507[1], 0, i506, 'CTA')
  i506.hide = !!i507[2]
  return i506
}

Deserializers["AudioController"] = function (request, data, root) {
  var i508 = root || request.c( 'AudioController' )
  var i509 = data
  request.r(i509[0], i509[1], 0, i508, 'BGM')
  request.r(i509[2], i509[3], 0, i508, 'musicSource')
  request.r(i509[4], i509[5], 0, i508, 'SFXPool')
  return i508
}

Deserializers["LunaController"] = function (request, data, root) {
  var i510 = root || request.c( 'LunaController' )
  var i511 = data
  i510.TimePlay = i511[0]
  i510.CountPlay = i511[1]
  i510.BGColor = new pc.Color(i511[2], i511[3], i511[4], i511[5])
  i510.GameBGColor = new pc.Color(i511[6], i511[7], i511[8], i511[9])
  i510.LevelTextColor = new pc.Color(i511[10], i511[11], i511[12], i511[13])
  i510.TitleTextColor = new pc.Color(i511[14], i511[15], i511[16], i511[17])
  i510.SubBGColor = new pc.Color(i511[18], i511[19], i511[20], i511[21])
  request.r(i511[22], i511[23], 0, i510, 'time')
  request.r(i511[24], i511[25], 0, i510, 'BGImage')
  request.r(i511[26], i511[27], 0, i510, 'GameBGImage')
  request.r(i511[28], i511[29], 0, i510, 'levelText')
  request.r(i511[30], i511[31], 0, i510, 'titleText')
  request.r(i511[32], i511[33], 0, i510, 'subBG')
  request.r(i511[34], i511[35], 0, i510, 'endCard')
  var i513 = i511[36]
  var i512 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i513.length; i += 2) {
  request.r(i513[i + 0], i513[i + 1], 1, i512, '')
  }
  i510.CTA = i512
  i510.count = i511[37]
  return i510
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i516 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i517 = data
  i516.ambientIntensity = i517[0]
  i516.reflectionIntensity = i517[1]
  i516.ambientMode = i517[2]
  i516.ambientLight = new pc.Color(i517[3], i517[4], i517[5], i517[6])
  i516.ambientSkyColor = new pc.Color(i517[7], i517[8], i517[9], i517[10])
  i516.ambientGroundColor = new pc.Color(i517[11], i517[12], i517[13], i517[14])
  i516.ambientEquatorColor = new pc.Color(i517[15], i517[16], i517[17], i517[18])
  i516.fogColor = new pc.Color(i517[19], i517[20], i517[21], i517[22])
  i516.fogEndDistance = i517[23]
  i516.fogStartDistance = i517[24]
  i516.fogDensity = i517[25]
  i516.fog = !!i517[26]
  request.r(i517[27], i517[28], 0, i516, 'skybox')
  i516.fogMode = i517[29]
  var i519 = i517[30]
  var i518 = []
  for(var i = 0; i < i519.length; i += 1) {
    i518.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i519[i + 0]) );
  }
  i516.lightmaps = i518
  i516.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i517[31], i516.lightProbes)
  i516.lightmapsMode = i517[32]
  i516.mixedBakeMode = i517[33]
  i516.environmentLightingMode = i517[34]
  i516.ambientProbe = new pc.SphericalHarmonicsL2(i517[35])
  request.r(i517[36], i517[37], 0, i516, 'customReflection')
  request.r(i517[38], i517[39], 0, i516, 'defaultReflection')
  i516.defaultReflectionMode = i517[40]
  i516.defaultReflectionResolution = i517[41]
  i516.sunLightObjectId = i517[42]
  i516.pixelLightCount = i517[43]
  i516.defaultReflectionHDR = !!i517[44]
  i516.hasLightDataAsset = !!i517[45]
  i516.hasManualGenerate = !!i517[46]
  return i516
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i522 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i523 = data
  request.r(i523[0], i523[1], 0, i522, 'lightmapColor')
  request.r(i523[2], i523[3], 0, i522, 'lightmapDirection')
  request.r(i523[4], i523[5], 0, i522, 'shadowMask')
  return i522
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i524 = root || new UnityEngine.LightProbes()
  var i525 = data
  return i524
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i532 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i533 = data
  var i535 = i533[0]
  var i534 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i535.length; i += 1) {
    i534.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i535[i + 0]));
  }
  i532.ShaderCompilationErrors = i534
  i532.name = i533[1]
  i532.guid = i533[2]
  var i537 = i533[3]
  var i536 = []
  for(var i = 0; i < i537.length; i += 1) {
    i536.push( i537[i + 0] );
  }
  i532.shaderDefinedKeywords = i536
  var i539 = i533[4]
  var i538 = []
  for(var i = 0; i < i539.length; i += 1) {
    i538.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i539[i + 0]) );
  }
  i532.passes = i538
  var i541 = i533[5]
  var i540 = []
  for(var i = 0; i < i541.length; i += 1) {
    i540.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i541[i + 0]) );
  }
  i532.usePasses = i540
  var i543 = i533[6]
  var i542 = []
  for(var i = 0; i < i543.length; i += 1) {
    i542.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i543[i + 0]) );
  }
  i532.defaultParameterValues = i542
  request.r(i533[7], i533[8], 0, i532, 'unityFallbackShader')
  i532.readDepth = !!i533[9]
  i532.hasDepthOnlyPass = !!i533[10]
  i532.isCreatedByShaderGraph = !!i533[11]
  i532.disableBatching = !!i533[12]
  i532.compiled = !!i533[13]
  return i532
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i546 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i547 = data
  i546.shaderName = i547[0]
  i546.errorMessage = i547[1]
  return i546
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i550 = root || new pc.UnityShaderPass()
  var i551 = data
  i550.id = i551[0]
  i550.subShaderIndex = i551[1]
  i550.name = i551[2]
  i550.passType = i551[3]
  i550.grabPassTextureName = i551[4]
  i550.usePass = !!i551[5]
  i550.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i551[6], i550.zTest)
  i550.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i551[7], i550.zWrite)
  i550.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i551[8], i550.culling)
  i550.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i551[9], i550.blending)
  i550.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i551[10], i550.alphaBlending)
  i550.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i551[11], i550.colorWriteMask)
  i550.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i551[12], i550.offsetUnits)
  i550.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i551[13], i550.offsetFactor)
  i550.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i551[14], i550.stencilRef)
  i550.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i551[15], i550.stencilReadMask)
  i550.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i551[16], i550.stencilWriteMask)
  i550.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i551[17], i550.stencilOp)
  i550.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i551[18], i550.stencilOpFront)
  i550.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i551[19], i550.stencilOpBack)
  var i553 = i551[20]
  var i552 = []
  for(var i = 0; i < i553.length; i += 1) {
    i552.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i553[i + 0]) );
  }
  i550.tags = i552
  var i555 = i551[21]
  var i554 = []
  for(var i = 0; i < i555.length; i += 1) {
    i554.push( i555[i + 0] );
  }
  i550.passDefinedKeywords = i554
  var i557 = i551[22]
  var i556 = []
  for(var i = 0; i < i557.length; i += 1) {
    i556.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i557[i + 0]) );
  }
  i550.passDefinedKeywordGroups = i556
  var i559 = i551[23]
  var i558 = []
  for(var i = 0; i < i559.length; i += 1) {
    i558.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i559[i + 0]) );
  }
  i550.variants = i558
  var i561 = i551[24]
  var i560 = []
  for(var i = 0; i < i561.length; i += 1) {
    i560.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i561[i + 0]) );
  }
  i550.excludedVariants = i560
  i550.hasDepthReader = !!i551[25]
  return i550
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i562 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i563 = data
  i562.val = i563[0]
  i562.name = i563[1]
  return i562
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i564 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i565 = data
  i564.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i565[0], i564.src)
  i564.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i565[1], i564.dst)
  i564.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i565[2], i564.op)
  return i564
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i566 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i567 = data
  i566.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i567[0], i566.pass)
  i566.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i567[1], i566.fail)
  i566.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i567[2], i566.zFail)
  i566.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i567[3], i566.comp)
  return i566
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i570 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i571 = data
  i570.name = i571[0]
  i570.value = i571[1]
  return i570
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i574 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i575 = data
  var i577 = i575[0]
  var i576 = []
  for(var i = 0; i < i577.length; i += 1) {
    i576.push( i577[i + 0] );
  }
  i574.keywords = i576
  i574.hasDiscard = !!i575[1]
  return i574
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i580 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i581 = data
  i580.passId = i581[0]
  i580.subShaderIndex = i581[1]
  var i583 = i581[2]
  var i582 = []
  for(var i = 0; i < i583.length; i += 1) {
    i582.push( i583[i + 0] );
  }
  i580.keywords = i582
  i580.vertexProgram = i581[3]
  i580.fragmentProgram = i581[4]
  i580.exportedForWebGl2 = !!i581[5]
  i580.readDepth = !!i581[6]
  return i580
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i586 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i587 = data
  request.r(i587[0], i587[1], 0, i586, 'shader')
  i586.pass = i587[2]
  return i586
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i590 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i591 = data
  i590.name = i591[0]
  i590.type = i591[1]
  i590.value = new pc.Vec4( i591[2], i591[3], i591[4], i591[5] )
  i590.textureValue = i591[6]
  i590.shaderPropertyFlag = i591[7]
  return i590
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i593 = data
  i592.name = i593[0]
  request.r(i593[1], i593[2], 0, i592, 'texture')
  i592.aabb = i593[3]
  i592.vertices = i593[4]
  i592.triangles = i593[5]
  i592.textureRect = UnityEngine.Rect.MinMaxRect(i593[6], i593[7], i593[8], i593[9])
  i592.packedRect = UnityEngine.Rect.MinMaxRect(i593[10], i593[11], i593[12], i593[13])
  i592.border = new pc.Vec4( i593[14], i593[15], i593[16], i593[17] )
  i592.transparency = i593[18]
  i592.bounds = i593[19]
  i592.pixelsPerUnit = i593[20]
  i592.textureWidth = i593[21]
  i592.textureHeight = i593[22]
  i592.nativeSize = new pc.Vec2( i593[23], i593[24] )
  i592.pivot = new pc.Vec2( i593[25], i593[26] )
  i592.textureRectOffset = new pc.Vec2( i593[27], i593[28] )
  return i592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i594 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i595 = data
  i594.name = i595[0]
  return i594
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i596 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i597 = data
  i596.name = i597[0]
  i596.ascent = i597[1]
  i596.originalLineHeight = i597[2]
  i596.fontSize = i597[3]
  var i599 = i597[4]
  var i598 = []
  for(var i = 0; i < i599.length; i += 1) {
    i598.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i599[i + 0]) );
  }
  i596.characterInfo = i598
  request.r(i597[5], i597[6], 0, i596, 'texture')
  i596.originalFontSize = i597[7]
  return i596
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i602 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i603 = data
  i602.index = i603[0]
  i602.advance = i603[1]
  i602.bearing = i603[2]
  i602.glyphWidth = i603[3]
  i602.glyphHeight = i603[4]
  i602.minX = i603[5]
  i602.maxX = i603[6]
  i602.minY = i603[7]
  i602.maxY = i603[8]
  i602.uvBottomLeftX = i603[9]
  i602.uvBottomLeftY = i603[10]
  i602.uvBottomRightX = i603[11]
  i602.uvBottomRightY = i603[12]
  i602.uvTopLeftX = i603[13]
  i602.uvTopLeftY = i603[14]
  i602.uvTopRightX = i603[15]
  i602.uvTopRightY = i603[16]
  return i602
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i604 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i605 = data
  i604.name = i605[0]
  i604.bytes64 = i605[1]
  i604.data = i605[2]
  return i604
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i606 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i607 = data
  var i609 = i607[0]
  var i608 = []
  for(var i = 0; i < i609.length; i += 2) {
  request.r(i609[i + 0], i609[i + 1], 2, i608, '')
  }
  i606.atlasAssets = i608
  i606.scale = i607[1]
  request.r(i607[2], i607[3], 0, i606, 'skeletonJSON')
  i606.isUpgradingBlendModeMaterials = !!i607[4]
  i606.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i607[5], i606.blendModeMaterials)
  var i611 = i607[6]
  var i610 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i611.length; i += 2) {
  request.r(i611[i + 0], i611[i + 1], 1, i610, '')
  }
  i606.skeletonDataModifiers = i610
  var i613 = i607[7]
  var i612 = []
  for(var i = 0; i < i613.length; i += 1) {
    i612.push( i613[i + 0] );
  }
  i606.fromAnimation = i612
  var i615 = i607[8]
  var i614 = []
  for(var i = 0; i < i615.length; i += 1) {
    i614.push( i615[i + 0] );
  }
  i606.toAnimation = i614
  i606.duration = i607[9]
  i606.defaultMix = i607[10]
  request.r(i607[11], i607[12], 0, i606, 'controller')
  return i606
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i618 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i619 = data
  i618.applyAdditiveMaterial = !!i619[0]
  var i621 = i619[1]
  var i620 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i621.length; i += 1) {
    i620.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i621[i + 0]));
  }
  i618.additiveMaterials = i620
  var i623 = i619[2]
  var i622 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i623.length; i += 1) {
    i622.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i623[i + 0]));
  }
  i618.multiplyMaterials = i622
  var i625 = i619[3]
  var i624 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i625.length; i += 1) {
    i624.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i625[i + 0]));
  }
  i618.screenMaterials = i624
  i618.requiresBlendModeMaterials = !!i619[4]
  return i618
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i628 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i629 = data
  i628.pageName = i629[0]
  request.r(i629[1], i629[2], 0, i628, 'material')
  return i628
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i632 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i633 = data
  request.r(i633[0], i633[1], 0, i632, 'atlasFile')
  var i635 = i633[2]
  var i634 = []
  for(var i = 0; i < i635.length; i += 2) {
  request.r(i635[i + 0], i635[i + 1], 2, i634, '')
  }
  i632.materials = i634
  i632.textureLoadingMode = i633[3]
  request.r(i633[4], i633[5], 0, i632, 'onDemandTextureLoader')
  return i632
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i638 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i639 = data
  i638.useSafeMode = !!i639[0]
  i638.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i639[1], i638.safeModeOptions)
  i638.timeScale = i639[2]
  i638.unscaledTimeScale = i639[3]
  i638.useSmoothDeltaTime = !!i639[4]
  i638.maxSmoothUnscaledTime = i639[5]
  i638.rewindCallbackMode = i639[6]
  i638.showUnityEditorReport = !!i639[7]
  i638.logBehaviour = i639[8]
  i638.drawGizmos = !!i639[9]
  i638.defaultRecyclable = !!i639[10]
  i638.defaultAutoPlay = i639[11]
  i638.defaultUpdateType = i639[12]
  i638.defaultTimeScaleIndependent = !!i639[13]
  i638.defaultEaseType = i639[14]
  i638.defaultEaseOvershootOrAmplitude = i639[15]
  i638.defaultEasePeriod = i639[16]
  i638.defaultAutoKill = !!i639[17]
  i638.defaultLoopType = i639[18]
  i638.debugMode = !!i639[19]
  i638.debugStoreTargetId = !!i639[20]
  i638.showPreviewPanel = !!i639[21]
  i638.storeSettingsLocation = i639[22]
  i638.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i639[23], i638.modules)
  i638.createASMDEF = !!i639[24]
  i638.showPlayingTweens = !!i639[25]
  i638.showPausedTweens = !!i639[26]
  return i638
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i640 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i641 = data
  i640.logBehaviour = i641[0]
  i640.nestedTweenFailureBehaviour = i641[1]
  return i640
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i642 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i643 = data
  i642.showPanel = !!i643[0]
  i642.audioEnabled = !!i643[1]
  i642.physicsEnabled = !!i643[2]
  i642.physics2DEnabled = !!i643[3]
  i642.spriteEnabled = !!i643[4]
  i642.uiEnabled = !!i643[5]
  i642.textMeshProEnabled = !!i643[6]
  i642.tk2DEnabled = !!i643[7]
  i642.deAudioEnabled = !!i643[8]
  i642.deUnityExtendedEnabled = !!i643[9]
  i642.epoOutlineEnabled = !!i643[10]
  return i642
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i644 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i645 = data
  var i647 = i645[0]
  var i646 = []
  for(var i = 0; i < i647.length; i += 1) {
    i646.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i647[i + 0]) );
  }
  i644.files = i646
  i644.componentToPrefabIds = i645[1]
  return i644
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i650 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i651 = data
  i650.path = i651[0]
  request.r(i651[1], i651[2], 0, i650, 'unityObject')
  return i650
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i652 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i653 = data
  var i655 = i653[0]
  var i654 = []
  for(var i = 0; i < i655.length; i += 1) {
    i654.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i655[i + 0]) );
  }
  i652.scriptsExecutionOrder = i654
  var i657 = i653[1]
  var i656 = []
  for(var i = 0; i < i657.length; i += 1) {
    i656.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i657[i + 0]) );
  }
  i652.sortingLayers = i656
  var i659 = i653[2]
  var i658 = []
  for(var i = 0; i < i659.length; i += 1) {
    i658.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i659[i + 0]) );
  }
  i652.cullingLayers = i658
  i652.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i653[3], i652.timeSettings)
  i652.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i653[4], i652.physicsSettings)
  i652.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i653[5], i652.physics2DSettings)
  i652.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i653[6], i652.qualitySettings)
  i652.enableRealtimeShadows = !!i653[7]
  i652.enableAutoInstancing = !!i653[8]
  i652.enableStaticBatching = !!i653[9]
  i652.enableDynamicBatching = !!i653[10]
  i652.usePreservativeDynamicBatching = !!i653[11]
  i652.lightmapEncodingQuality = i653[12]
  i652.desiredColorSpace = i653[13]
  var i661 = i653[14]
  var i660 = []
  for(var i = 0; i < i661.length; i += 1) {
    i660.push( i661[i + 0] );
  }
  i652.allTags = i660
  return i652
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i664 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i665 = data
  i664.name = i665[0]
  i664.value = i665[1]
  return i664
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i668 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i669 = data
  i668.id = i669[0]
  i668.name = i669[1]
  i668.value = i669[2]
  return i668
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i672 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i673 = data
  i672.id = i673[0]
  i672.name = i673[1]
  return i672
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i674 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i675 = data
  i674.fixedDeltaTime = i675[0]
  i674.maximumDeltaTime = i675[1]
  i674.timeScale = i675[2]
  i674.maximumParticleTimestep = i675[3]
  return i674
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i676 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i677 = data
  i676.gravity = new pc.Vec3( i677[0], i677[1], i677[2] )
  i676.defaultSolverIterations = i677[3]
  i676.bounceThreshold = i677[4]
  i676.autoSyncTransforms = !!i677[5]
  i676.autoSimulation = !!i677[6]
  var i679 = i677[7]
  var i678 = []
  for(var i = 0; i < i679.length; i += 1) {
    i678.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i679[i + 0]) );
  }
  i676.collisionMatrix = i678
  return i676
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i682 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i683 = data
  i682.enabled = !!i683[0]
  i682.layerId = i683[1]
  i682.otherLayerId = i683[2]
  return i682
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i684 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i685 = data
  request.r(i685[0], i685[1], 0, i684, 'material')
  i684.gravity = new pc.Vec2( i685[2], i685[3] )
  i684.positionIterations = i685[4]
  i684.velocityIterations = i685[5]
  i684.velocityThreshold = i685[6]
  i684.maxLinearCorrection = i685[7]
  i684.maxAngularCorrection = i685[8]
  i684.maxTranslationSpeed = i685[9]
  i684.maxRotationSpeed = i685[10]
  i684.baumgarteScale = i685[11]
  i684.baumgarteTOIScale = i685[12]
  i684.timeToSleep = i685[13]
  i684.linearSleepTolerance = i685[14]
  i684.angularSleepTolerance = i685[15]
  i684.defaultContactOffset = i685[16]
  i684.autoSimulation = !!i685[17]
  i684.queriesHitTriggers = !!i685[18]
  i684.queriesStartInColliders = !!i685[19]
  i684.callbacksOnDisable = !!i685[20]
  i684.reuseCollisionCallbacks = !!i685[21]
  i684.autoSyncTransforms = !!i685[22]
  var i687 = i685[23]
  var i686 = []
  for(var i = 0; i < i687.length; i += 1) {
    i686.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i687[i + 0]) );
  }
  i684.collisionMatrix = i686
  return i684
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i690 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i691 = data
  i690.enabled = !!i691[0]
  i690.layerId = i691[1]
  i690.otherLayerId = i691[2]
  return i690
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i692 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i693 = data
  var i695 = i693[0]
  var i694 = []
  for(var i = 0; i < i695.length; i += 1) {
    i694.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i695[i + 0]) );
  }
  i692.qualityLevels = i694
  var i697 = i693[1]
  var i696 = []
  for(var i = 0; i < i697.length; i += 1) {
    i696.push( i697[i + 0] );
  }
  i692.names = i696
  i692.shadows = i693[2]
  i692.anisotropicFiltering = i693[3]
  i692.antiAliasing = i693[4]
  i692.lodBias = i693[5]
  i692.shadowCascades = i693[6]
  i692.shadowDistance = i693[7]
  i692.shadowmaskMode = i693[8]
  i692.shadowProjection = i693[9]
  i692.shadowResolution = i693[10]
  i692.softParticles = !!i693[11]
  i692.softVegetation = !!i693[12]
  i692.activeColorSpace = i693[13]
  i692.desiredColorSpace = i693[14]
  i692.masterTextureLimit = i693[15]
  i692.maxQueuedFrames = i693[16]
  i692.particleRaycastBudget = i693[17]
  i692.pixelLightCount = i693[18]
  i692.realtimeReflectionProbes = !!i693[19]
  i692.shadowCascade2Split = i693[20]
  i692.shadowCascade4Split = new pc.Vec3( i693[21], i693[22], i693[23] )
  i692.streamingMipmapsActive = !!i693[24]
  i692.vSyncCount = i693[25]
  i692.asyncUploadBufferSize = i693[26]
  i692.asyncUploadTimeSlice = i693[27]
  i692.billboardsFaceCameraPosition = !!i693[28]
  i692.shadowNearPlaneOffset = i693[29]
  i692.streamingMipmapsMemoryBudget = i693[30]
  i692.maximumLODLevel = i693[31]
  i692.streamingMipmapsAddAllCameras = !!i693[32]
  i692.streamingMipmapsMaxLevelReduction = i693[33]
  i692.streamingMipmapsRenderersPerFrame = i693[34]
  i692.resolutionScalingFixedDPIFactor = i693[35]
  i692.streamingMipmapsMaxFileIORequests = i693[36]
  i692.currentQualityLevel = i693[37]
  return i692
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"35":[36],"37":[36],"38":[36],"39":[36],"40":[36],"41":[36],"42":[43],"44":[2],"45":[46],"47":[46],"48":[46],"49":[46],"50":[46],"51":[46],"52":[53],"54":[53],"55":[53],"56":[53],"57":[53],"58":[53],"59":[53],"60":[53],"61":[53],"62":[53],"63":[53],"64":[53],"65":[53],"66":[2],"67":[68],"69":[70],"71":[70],"8":[7],"72":[22],"73":[74],"75":[7],"76":[11,7],"77":[68],"22":[11,7],"78":[79,68],"80":[68],"81":[68,82],"83":[46],"84":[53],"85":[74],"86":[87],"88":[89],"90":[2],"91":[92],"93":[7],"94":[68,7],"95":[7,11],"96":[7],"97":[11,7],"98":[68],"99":[11,7],"100":[7],"101":[102],"103":[102],"104":[102],"105":[7],"106":[7],"10":[8],"12":[11,7],"107":[7],"9":[8],"108":[7],"109":[7],"110":[7],"111":[7],"112":[7],"113":[7],"114":[7],"17":[7],"115":[7],"116":[11,7],"117":[7],"118":[7],"119":[7],"16":[7],"13":[11,7],"120":[7],"121":[5],"122":[5],"6":[5],"123":[5],"124":[2],"125":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","UnityEngine.MonoBehaviour","CrushGameController","UnityEngine.GameObject","UnityEngine.AudioClip","Spine.Unity.SkeletonGraphic","UnityEngine.UI.Button","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","DG.Tweening.DOTweenAnimation","UnityEngine.AudioSource","LayoutController","AudioController","UnityEngine.Transform","LunaController","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonSubmeshGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonRenderer","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "08/04/2026 10:21:04";

Deserializers.lunaDaysRunning = "126.7";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_HuyNQ_TPBT_V01_NgocNDL";

Deserializers.lunaAppID = "44827";

Deserializers.projectId = "5b44dfd2230fe054ca8da1b65d37e310";

Deserializers.packagesInfo = "com.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "True";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1936";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4863";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, physics2d, particle-system, prefabs, mecanim-wasm";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.DefaultCompany.2DProject";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "2fac790c-7cde-4721-82a4-ef6d245de9fa";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

