var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i392 = root || request.c( 'UnityEngine.JointSpring' )
  var i393 = data
  i392.spring = i393[0]
  i392.damper = i393[1]
  i392.targetPosition = i393[2]
  return i392
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i394 = root || request.c( 'UnityEngine.JointMotor' )
  var i395 = data
  i394.m_TargetVelocity = i395[0]
  i394.m_Force = i395[1]
  i394.m_FreeSpin = i395[2]
  return i394
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i396 = root || request.c( 'UnityEngine.JointLimits' )
  var i397 = data
  i396.m_Min = i397[0]
  i396.m_Max = i397[1]
  i396.m_Bounciness = i397[2]
  i396.m_BounceMinVelocity = i397[3]
  i396.m_ContactDistance = i397[4]
  i396.minBounce = i397[5]
  i396.maxBounce = i397[6]
  return i396
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i398 = root || request.c( 'UnityEngine.JointDrive' )
  var i399 = data
  i398.m_PositionSpring = i399[0]
  i398.m_PositionDamper = i399[1]
  i398.m_MaximumForce = i399[2]
  i398.m_UseAcceleration = i399[3]
  return i398
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i400 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i401 = data
  i400.m_Spring = i401[0]
  i400.m_Damper = i401[1]
  return i400
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i402 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i403 = data
  i402.m_Limit = i403[0]
  i402.m_Bounciness = i403[1]
  i402.m_ContactDistance = i403[2]
  return i402
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i404 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i405 = data
  i404.m_ExtremumSlip = i405[0]
  i404.m_ExtremumValue = i405[1]
  i404.m_AsymptoteSlip = i405[2]
  i404.m_AsymptoteValue = i405[3]
  i404.m_Stiffness = i405[4]
  return i404
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i406 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i407 = data
  i406.m_LowerAngle = i407[0]
  i406.m_UpperAngle = i407[1]
  return i406
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i408 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i409 = data
  i408.m_MotorSpeed = i409[0]
  i408.m_MaximumMotorTorque = i409[1]
  return i408
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i410 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i411 = data
  i410.m_DampingRatio = i411[0]
  i410.m_Frequency = i411[1]
  i410.m_Angle = i411[2]
  return i410
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i412 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i413 = data
  i412.m_LowerTranslation = i413[0]
  i412.m_UpperTranslation = i413[1]
  return i412
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i415 = data
  i414.name = i415[0]
  i414.width = i415[1]
  i414.height = i415[2]
  i414.mipmapCount = i415[3]
  i414.anisoLevel = i415[4]
  i414.filterMode = i415[5]
  i414.hdr = !!i415[6]
  i414.format = i415[7]
  i414.wrapMode = i415[8]
  i414.alphaIsTransparency = !!i415[9]
  i414.alphaSource = i415[10]
  i414.graphicsFormat = i415[11]
  i414.sRGBTexture = !!i415[12]
  i414.desiredColorSpace = i415[13]
  i414.wrapU = i415[14]
  i414.wrapV = i415[15]
  return i414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i416 = root || new pc.UnityMaterial()
  var i417 = data
  i416.name = i417[0]
  request.r(i417[1], i417[2], 0, i416, 'shader')
  i416.renderQueue = i417[3]
  i416.enableInstancing = !!i417[4]
  var i419 = i417[5]
  var i418 = []
  for(var i = 0; i < i419.length; i += 1) {
    i418.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i419[i + 0]) );
  }
  i416.floatParameters = i418
  var i421 = i417[6]
  var i420 = []
  for(var i = 0; i < i421.length; i += 1) {
    i420.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i421[i + 0]) );
  }
  i416.colorParameters = i420
  var i423 = i417[7]
  var i422 = []
  for(var i = 0; i < i423.length; i += 1) {
    i422.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i423[i + 0]) );
  }
  i416.vectorParameters = i422
  var i425 = i417[8]
  var i424 = []
  for(var i = 0; i < i425.length; i += 1) {
    i424.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i425[i + 0]) );
  }
  i416.textureParameters = i424
  var i427 = i417[9]
  var i426 = []
  for(var i = 0; i < i427.length; i += 1) {
    i426.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i427[i + 0]) );
  }
  i416.materialFlags = i426
  return i416
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i430 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i431 = data
  i430.name = i431[0]
  i430.value = i431[1]
  return i430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i435 = data
  i434.name = i435[0]
  i434.value = new pc.Color(i435[1], i435[2], i435[3], i435[4])
  return i434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i438 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i439 = data
  i438.name = i439[0]
  i438.value = new pc.Vec4( i439[1], i439[2], i439[3], i439[4] )
  return i438
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i442 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i443 = data
  i442.name = i443[0]
  request.r(i443[1], i443[2], 0, i442, 'value')
  return i442
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i447 = data
  i446.name = i447[0]
  i446.enabled = !!i447[1]
  return i446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i448 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i449 = data
  i448.name = i449[0]
  i448.index = i449[1]
  i448.startup = !!i449[2]
  return i448
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i450 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i451 = data
  i450.aspect = i451[0]
  i450.orthographic = !!i451[1]
  i450.orthographicSize = i451[2]
  i450.backgroundColor = new pc.Color(i451[3], i451[4], i451[5], i451[6])
  i450.nearClipPlane = i451[7]
  i450.farClipPlane = i451[8]
  i450.fieldOfView = i451[9]
  i450.depth = i451[10]
  i450.clearFlags = i451[11]
  i450.cullingMask = i451[12]
  i450.rect = i451[13]
  request.r(i451[14], i451[15], 0, i450, 'targetTexture')
  i450.usePhysicalProperties = !!i451[16]
  i450.focalLength = i451[17]
  i450.sensorSize = new pc.Vec2( i451[18], i451[19] )
  i450.lensShift = new pc.Vec2( i451[20], i451[21] )
  i450.gateFit = i451[22]
  i450.commandBufferCount = i451[23]
  i450.cameraType = i451[24]
  i450.enabled = !!i451[25]
  return i450
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i453 = data
  i452.name = i453[0]
  i452.tagId = i453[1]
  i452.enabled = !!i453[2]
  i452.isStatic = !!i453[3]
  i452.layer = i453[4]
  return i452
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i454 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i455 = data
  request.r(i455[0], i455[1], 0, i454, 'm_FirstSelected')
  i454.m_sendNavigationEvents = !!i455[2]
  i454.m_DragThreshold = i455[3]
  return i454
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i456 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i457 = data
  i456.m_HorizontalAxis = i457[0]
  i456.m_VerticalAxis = i457[1]
  i456.m_SubmitButton = i457[2]
  i456.m_CancelButton = i457[3]
  i456.m_InputActionsPerSecond = i457[4]
  i456.m_RepeatDelay = i457[5]
  i456.m_ForceModuleActive = !!i457[6]
  i456.m_SendPointerHoverToParent = !!i457[7]
  return i456
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i458 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i459 = data
  i458.pivot = new pc.Vec2( i459[0], i459[1] )
  i458.anchorMin = new pc.Vec2( i459[2], i459[3] )
  i458.anchorMax = new pc.Vec2( i459[4], i459[5] )
  i458.sizeDelta = new pc.Vec2( i459[6], i459[7] )
  i458.anchoredPosition3D = new pc.Vec3( i459[8], i459[9], i459[10] )
  i458.rotation = new pc.Quat(i459[11], i459[12], i459[13], i459[14])
  i458.scale = new pc.Vec3( i459[15], i459[16], i459[17] )
  return i458
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i460 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i461 = data
  i460.planeDistance = i461[0]
  i460.referencePixelsPerUnit = i461[1]
  i460.isFallbackOverlay = !!i461[2]
  i460.renderMode = i461[3]
  i460.renderOrder = i461[4]
  i460.sortingLayerName = i461[5]
  i460.sortingOrder = i461[6]
  i460.scaleFactor = i461[7]
  request.r(i461[8], i461[9], 0, i460, 'worldCamera')
  i460.overrideSorting = !!i461[10]
  i460.pixelPerfect = !!i461[11]
  i460.targetDisplay = i461[12]
  i460.overridePixelPerfect = !!i461[13]
  i460.enabled = !!i461[14]
  return i460
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i462 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i463 = data
  i462.m_UiScaleMode = i463[0]
  i462.m_ReferencePixelsPerUnit = i463[1]
  i462.m_ScaleFactor = i463[2]
  i462.m_ReferenceResolution = new pc.Vec2( i463[3], i463[4] )
  i462.m_ScreenMatchMode = i463[5]
  i462.m_MatchWidthOrHeight = i463[6]
  i462.m_PhysicalUnit = i463[7]
  i462.m_FallbackScreenDPI = i463[8]
  i462.m_DefaultSpriteDPI = i463[9]
  i462.m_DynamicPixelsPerUnit = i463[10]
  i462.m_PresetInfoIsWorld = !!i463[11]
  return i462
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i464 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i465 = data
  i464.m_IgnoreReversedGraphics = !!i465[0]
  i464.m_BlockingObjects = i465[1]
  i464.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i465[2] )
  return i464
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i466 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i467 = data
  i466.cullTransparentMesh = !!i467[0]
  return i466
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i468 = root || request.c( 'UnityEngine.UI.Image' )
  var i469 = data
  request.r(i469[0], i469[1], 0, i468, 'm_Sprite')
  i468.m_Type = i469[2]
  i468.m_PreserveAspect = !!i469[3]
  i468.m_FillCenter = !!i469[4]
  i468.m_FillMethod = i469[5]
  i468.m_FillAmount = i469[6]
  i468.m_FillClockwise = !!i469[7]
  i468.m_FillOrigin = i469[8]
  i468.m_UseSpriteMesh = !!i469[9]
  i468.m_PixelsPerUnitMultiplier = i469[10]
  request.r(i469[11], i469[12], 0, i468, 'm_Material')
  i468.m_Maskable = !!i469[13]
  i468.m_Color = new pc.Color(i469[14], i469[15], i469[16], i469[17])
  i468.m_RaycastTarget = !!i469[18]
  i468.m_RaycastPadding = new pc.Vec4( i469[19], i469[20], i469[21], i469[22] )
  return i468
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i470 = root || request.c( 'UnityEngine.UI.Text' )
  var i471 = data
  i470.m_FontData = request.d('UnityEngine.UI.FontData', i471[0], i470.m_FontData)
  i470.m_Text = i471[1]
  request.r(i471[2], i471[3], 0, i470, 'm_Material')
  i470.m_Maskable = !!i471[4]
  i470.m_Color = new pc.Color(i471[5], i471[6], i471[7], i471[8])
  i470.m_RaycastTarget = !!i471[9]
  i470.m_RaycastPadding = new pc.Vec4( i471[10], i471[11], i471[12], i471[13] )
  return i470
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i472 = root || request.c( 'UnityEngine.UI.FontData' )
  var i473 = data
  request.r(i473[0], i473[1], 0, i472, 'm_Font')
  i472.m_FontSize = i473[2]
  i472.m_FontStyle = i473[3]
  i472.m_BestFit = !!i473[4]
  i472.m_MinSize = i473[5]
  i472.m_MaxSize = i473[6]
  i472.m_Alignment = i473[7]
  i472.m_AlignByGeometry = !!i473[8]
  i472.m_RichText = !!i473[9]
  i472.m_HorizontalOverflow = i473[10]
  i472.m_VerticalOverflow = i473[11]
  i472.m_LineSpacing = i473[12]
  return i472
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i474 = root || request.c( 'UnityEngine.UI.Slider' )
  var i475 = data
  request.r(i475[0], i475[1], 0, i474, 'm_FillRect')
  request.r(i475[2], i475[3], 0, i474, 'm_HandleRect')
  i474.m_Direction = i475[4]
  i474.m_MinValue = i475[5]
  i474.m_MaxValue = i475[6]
  i474.m_WholeNumbers = !!i475[7]
  i474.m_Value = i475[8]
  i474.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i475[9], i474.m_OnValueChanged)
  i474.m_Navigation = request.d('UnityEngine.UI.Navigation', i475[10], i474.m_Navigation)
  i474.m_Transition = i475[11]
  i474.m_Colors = request.d('UnityEngine.UI.ColorBlock', i475[12], i474.m_Colors)
  i474.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i475[13], i474.m_SpriteState)
  i474.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i475[14], i474.m_AnimationTriggers)
  i474.m_Interactable = !!i475[15]
  request.r(i475[16], i475[17], 0, i474, 'm_TargetGraphic')
  return i474
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i476 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i477 = data
  i476.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i477[0], i476.m_PersistentCalls)
  return i476
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i478 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i479 = data
  var i481 = i479[0]
  var i480 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i481.length; i += 1) {
    i480.add(request.d('UnityEngine.Events.PersistentCall', i481[i + 0]));
  }
  i478.m_Calls = i480
  return i478
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i484 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i485 = data
  request.r(i485[0], i485[1], 0, i484, 'm_Target')
  i484.m_TargetAssemblyTypeName = i485[2]
  i484.m_MethodName = i485[3]
  i484.m_Mode = i485[4]
  i484.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i485[5], i484.m_Arguments)
  i484.m_CallState = i485[6]
  return i484
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i486 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i487 = data
  i486.m_Mode = i487[0]
  i486.m_WrapAround = !!i487[1]
  request.r(i487[2], i487[3], 0, i486, 'm_SelectOnUp')
  request.r(i487[4], i487[5], 0, i486, 'm_SelectOnDown')
  request.r(i487[6], i487[7], 0, i486, 'm_SelectOnLeft')
  request.r(i487[8], i487[9], 0, i486, 'm_SelectOnRight')
  return i486
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i488 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i489 = data
  i488.m_NormalColor = new pc.Color(i489[0], i489[1], i489[2], i489[3])
  i488.m_HighlightedColor = new pc.Color(i489[4], i489[5], i489[6], i489[7])
  i488.m_PressedColor = new pc.Color(i489[8], i489[9], i489[10], i489[11])
  i488.m_SelectedColor = new pc.Color(i489[12], i489[13], i489[14], i489[15])
  i488.m_DisabledColor = new pc.Color(i489[16], i489[17], i489[18], i489[19])
  i488.m_ColorMultiplier = i489[20]
  i488.m_FadeDuration = i489[21]
  return i488
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i490 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i491 = data
  request.r(i491[0], i491[1], 0, i490, 'm_HighlightedSprite')
  request.r(i491[2], i491[3], 0, i490, 'm_PressedSprite')
  request.r(i491[4], i491[5], 0, i490, 'm_SelectedSprite')
  request.r(i491[6], i491[7], 0, i490, 'm_DisabledSprite')
  return i490
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i492 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i493 = data
  i492.m_NormalTrigger = i493[0]
  i492.m_HighlightedTrigger = i493[1]
  i492.m_PressedTrigger = i493[2]
  i492.m_SelectedTrigger = i493[3]
  i492.m_DisabledTrigger = i493[4]
  return i492
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i494 = root || request.c( 'UnityEngine.UI.Mask' )
  var i495 = data
  i494.m_ShowMaskGraphic = !!i495[0]
  return i494
}

Deserializers["TeaGameController"] = function (request, data, root) {
  var i496 = root || request.c( 'TeaGameController' )
  var i497 = data
  var i499 = i497[0]
  var i498 = new (System.Collections.Generic.List$1(Bridge.ns('TeaGameController+TeaBeat')))
  for(var i = 0; i < i499.length; i += 1) {
    i498.add(request.d('TeaGameController+TeaBeat', i499[i + 0]));
  }
  i496.Beats = i498
  request.r(i497[1], i497[2], 0, i496, 'Tea')
  request.r(i497[3], i497[4], 0, i496, 'Krit')
  request.r(i497[5], i497[6], 0, i496, 'Pakorn')
  request.r(i497[7], i497[8], 0, i496, 'Fight')
  i496.Drink = i497[9]
  i496.Recover = i497[10]
  i496.Angry = i497[11]
  i496.Chase = i497[12]
  i496.FightShowTime = i497[13]
  request.r(i497[14], i497[15], 0, i496, 'AngrySfx')
  request.r(i497[16], i497[17], 0, i496, 'HitSfx')
  request.r(i497[18], i497[19], 0, i496, 'SlapSfx')
  request.r(i497[20], i497[21], 0, i496, 'LevelRoot')
  request.r(i497[22], i497[23], 0, i496, 'DragLayer')
  var i501 = i497[24]
  var i500 = new (System.Collections.Generic.List$1(Bridge.ns('DriveStep')))
  for(var i = 0; i < i501.length; i += 1) {
    i500.add(request.d('DriveStep', i501[i + 0]));
  }
  i496.Steps = i500
  i496.ReturnTime = i497[25]
  i496.BaseSkin = i497[26]
  i496.StrictOrder = !!i497[27]
  request.r(i497[28], i497[29], 0, i496, 'CurrentStepText')
  request.r(i497[30], i497[31], 0, i496, 'MaxStepText')
  request.r(i497[32], i497[33], 0, i496, 'Slider')
  i496.FillSliderByProgress = !!i497[34]
  request.r(i497[35], i497[36], 0, i496, 'WinFrame')
  request.r(i497[37], i497[38], 0, i496, 'FailFrame')
  i496.WinDelay = i497[39]
  i496.FailDelay = i497[40]
  request.r(i497[41], i497[42], 0, i496, 'HintButton')
  request.r(i497[43], i497[44], 0, i496, 'HintCountText')
  i496.HintCount = i497[45]
  request.r(i497[46], i497[47], 0, i496, 'Hand')
  i496.TutorialStepIndex = i497[48]
  i496.DragCountTime = i497[49]
  i496.IdleHintDelay = i497[50]
  request.r(i497[51], i497[52], 0, i496, 'DefaultPickupSfx')
  i496.ComicBlockTime = i497[53]
  i496.ComicChatDelays = i497[54]
  i496.ComicBgFade = i497[55]
  i496.ComicChatPop = i497[56]
  i496.ComicEndDelay = i497[57]
  i496.WinNoComicTime = i497[58]
  return i496
}

Deserializers["TeaGameController+TeaBeat"] = function (request, data, root) {
  var i504 = root || request.c( 'TeaGameController+TeaBeat' )
  var i505 = data
  i504.SipAt = i505[0]
  i504.TeaAt = i505[1]
  i504.RecoverAt = i505[2]
  i504.WinAt = i505[3]
  return i504
}

Deserializers["DriveStep"] = function (request, data, root) {
  var i508 = root || request.c( 'DriveStep' )
  var i509 = data
  i508.Name = i509[0]
  i508.IsTap = !!i509[1]
  request.r(i509[2], i509[3], 0, i508, 'Drag')
  request.r(i509[4], i509[5], 0, i508, 'Target')
  i508.LockTime = i509[6]
  var i511 = i509[7]
  var i510 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i511.length; i += 2) {
  request.r(i511[i + 0], i511[i + 1], 1, i510, '')
  }
  i508.ShowWhileDragging = i510
  var i513 = i509[8]
  var i512 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i513.length; i += 2) {
  request.r(i513[i + 0], i513[i + 1], 1, i512, '')
  }
  i508.HideWhileDragging = i512
  request.r(i509[9], i509[10], 0, i508, 'PickupSkeleton')
  i508.PickupAnim = i509[11]
  i508.RestoreAnim = i509[12]
  i508.PickupSkin = i509[13]
  i508.RestoreSkin = i509[14]
  var i515 = i509[15]
  var i514 = new (System.Collections.Generic.List$1(Bridge.ns('DriveToggle')))
  for(var i = 0; i < i515.length; i += 1) {
    i514.add(request.d('DriveToggle', i515[i + 0]));
  }
  i508.Toggles = i514
  var i517 = i509[16]
  var i516 = new (System.Collections.Generic.List$1(Bridge.ns('DriveAnim')))
  for(var i = 0; i < i517.length; i += 1) {
    i516.add(request.d('DriveAnim', i517[i + 0]));
  }
  i508.Anims = i516
  var i519 = i509[17]
  var i518 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSkinPart')))
  for(var i = 0; i < i519.length; i += 1) {
    i518.add(request.d('DriveSkinPart', i519[i + 0]));
  }
  i508.SkinParts = i518
  var i521 = i509[18]
  var i520 = new (System.Collections.Generic.List$1(Bridge.ns('DriveFade')))
  for(var i = 0; i < i521.length; i += 1) {
    i520.add(request.d('DriveFade', i521[i + 0]));
  }
  i508.Fades = i520
  var i523 = i509[19]
  var i522 = new (System.Collections.Generic.List$1(Bridge.ns('DriveMove')))
  for(var i = 0; i < i523.length; i += 1) {
    i522.add(request.d('DriveMove', i523[i + 0]));
  }
  i508.Moves = i522
  var i525 = i509[20]
  var i524 = new (System.Collections.Generic.List$1(Bridge.ns('DriveScale')))
  for(var i = 0; i < i525.length; i += 1) {
    i524.add(request.d('DriveScale', i525[i + 0]));
  }
  i508.Scales = i524
  var i527 = i509[21]
  var i526 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSfx')))
  for(var i = 0; i < i527.length; i += 1) {
    i526.add(request.d('DriveSfx', i527[i + 0]));
  }
  i508.Sfx = i526
  return i508
}

Deserializers["DriveToggle"] = function (request, data, root) {
  var i532 = root || request.c( 'DriveToggle' )
  var i533 = data
  request.r(i533[0], i533[1], 0, i532, 'Target')
  i532.On = !!i533[2]
  i532.Delay = i533[3]
  return i532
}

Deserializers["DriveAnim"] = function (request, data, root) {
  var i536 = root || request.c( 'DriveAnim' )
  var i537 = data
  request.r(i537[0], i537[1], 0, i536, 'Skeleton')
  i536.Delay = i537[2]
  i536.Anim = i537[3]
  i536.Time = i537[4]
  i536.Then = i537[5]
  i536.ThenTime = i537[6]
  i536.Next = i537[7]
  i536.Once = !!i537[8]
  return i536
}

Deserializers["DriveSkinPart"] = function (request, data, root) {
  var i540 = root || request.c( 'DriveSkinPart' )
  var i541 = data
  request.r(i541[0], i541[1], 0, i540, 'Skeleton')
  i540.Part = i541[2]
  i540.Wear = !!i541[3]
  i540.Delay = i541[4]
  return i540
}

Deserializers["DriveFade"] = function (request, data, root) {
  var i544 = root || request.c( 'DriveFade' )
  var i545 = data
  request.r(i545[0], i545[1], 0, i544, 'Target')
  i544.Delay = i545[2]
  i544.Duration = i545[3]
  i544.To = i545[4]
  return i544
}

Deserializers["DriveMove"] = function (request, data, root) {
  var i548 = root || request.c( 'DriveMove' )
  var i549 = data
  request.r(i549[0], i549[1], 0, i548, 'Target')
  i548.Delay = i549[2]
  i548.To = new pc.Vec2( i549[3], i549[4] )
  i548.Duration = i549[5]
  i548.Ease = i549[6]
  return i548
}

Deserializers["DriveScale"] = function (request, data, root) {
  var i552 = root || request.c( 'DriveScale' )
  var i553 = data
  request.r(i553[0], i553[1], 0, i552, 'Target')
  i552.Delay = i553[2]
  i552.To = new pc.Vec3( i553[3], i553[4], i553[5] )
  i552.Duration = i553[6]
  i552.Ease = i553[7]
  return i552
}

Deserializers["DriveSfx"] = function (request, data, root) {
  var i556 = root || request.c( 'DriveSfx' )
  var i557 = data
  request.r(i557[0], i557[1], 0, i556, 'Clip')
  i556.Delay = i557[2]
  return i556
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i558 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i559 = data
  request.r(i559[0], i559[1], 0, i558, 'skeletonDataAsset')
  request.r(i559[2], i559[3], 0, i558, 'additiveMaterial')
  request.r(i559[4], i559[5], 0, i558, 'multiplyMaterial')
  request.r(i559[6], i559[7], 0, i558, 'screenMaterial')
  i558.forceAdditiveMaterial = !!i559[8]
  i558.initialSkinName = i559[9]
  i558.initialFlipX = !!i559[10]
  i558.initialFlipY = !!i559[11]
  i558.startingAnimation = i559[12]
  i558.startingLoop = !!i559[13]
  i558.timeScale = i559[14]
  i558.freeze = !!i559[15]
  i558.layoutScaleMode = i559[16]
  i558.updateWhenInvisible = i559[17]
  i558.allowMultipleCanvasRenderers = !!i559[18]
  var i561 = i559[19]
  var i560 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i561.length; i += 2) {
  request.r(i561[i + 0], i561[i + 1], 1, i560, '')
  }
  i558.canvasRenderers = i560
  i558.enableSeparatorSlots = !!i559[20]
  i558.updateSeparatorPartLocation = !!i559[21]
  i558.updateSeparatorPartScale = !!i559[22]
  i558.disableMeshAssignmentOnOverride = !!i559[23]
  i558.m_SkeletonColor = new pc.Color(i559[24], i559[25], i559[26], i559[27])
  i558.referenceSize = new pc.Vec2( i559[28], i559[29] )
  i558.pivotOffset = new pc.Vec2( i559[30], i559[31] )
  i558.referenceScale = i559[32]
  i558.layoutScale = i559[33]
  i558.rectTransformSize = new pc.Vec2( i559[34], i559[35] )
  i558.editReferenceRect = !!i559[36]
  var i563 = i559[37]
  var i562 = []
  for(var i = 0; i < i563.length; i += 1) {
    i562.push( i563[i + 0] );
  }
  i558.separatorSlotNames = i562
  var i565 = i559[38]
  var i564 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i565.length; i += 2) {
  request.r(i565[i + 0], i565[i + 1], 1, i564, '')
  }
  i558.separatorParts = i564
  i558.physicsPositionInheritanceFactor = new pc.Vec2( i559[39], i559[40] )
  i558.physicsRotationInheritanceFactor = i559[41]
  request.r(i559[42], i559[43], 0, i558, 'physicsMovementRelativeTo')
  i558.meshGenerator = request.d('Spine.Unity.MeshGenerator', i559[44], i558.meshGenerator)
  i558.updateTiming = i559[45]
  i558.unscaledTime = !!i559[46]
  request.r(i559[47], i559[48], 0, i558, 'm_Material')
  i558.m_Maskable = !!i559[49]
  i558.m_Color = new pc.Color(i559[50], i559[51], i559[52], i559[53])
  i558.m_RaycastTarget = !!i559[54]
  i558.m_RaycastPadding = new pc.Vec4( i559[55], i559[56], i559[57], i559[58] )
  return i558
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i572 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i573 = data
  i572.settings = request.d('Spine.Unity.MeshGenerator+Settings', i573[0], i572.settings)
  return i572
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i574 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i575 = data
  i574.useClipping = !!i575[0]
  i574.zSpacing = i575[1]
  i574.tintBlack = !!i575[2]
  i574.canvasGroupCompatible = !!i575[3]
  i574.pmaVertexColors = !!i575[4]
  i574.addNormals = !!i575[5]
  i574.calculateTangents = !!i575[6]
  i574.immutableTriangles = !!i575[7]
  return i574
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i576 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i577 = data
  i576.m_Alpha = i577[0]
  i576.m_Interactable = !!i577[1]
  i576.m_BlocksRaycasts = !!i577[2]
  i576.m_IgnoreParentGroups = !!i577[3]
  i576.enabled = !!i577[4]
  return i576
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i578 = root || request.c( 'UnityEngine.UI.Button' )
  var i579 = data
  i578.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i579[0], i578.m_OnClick)
  i578.m_Navigation = request.d('UnityEngine.UI.Navigation', i579[1], i578.m_Navigation)
  i578.m_Transition = i579[2]
  i578.m_Colors = request.d('UnityEngine.UI.ColorBlock', i579[3], i578.m_Colors)
  i578.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i579[4], i578.m_SpriteState)
  i578.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i579[5], i578.m_AnimationTriggers)
  i578.m_Interactable = !!i579[6]
  request.r(i579[7], i579[8], 0, i578, 'm_TargetGraphic')
  return i578
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i580 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i581 = data
  i580.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i581[0], i580.m_PersistentCalls)
  return i580
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i582 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i583 = data
  i582.targetIsSelf = !!i583[0]
  request.r(i583[1], i583[2], 0, i582, 'targetGO')
  i582.tweenTargetIsTargetGO = !!i583[3]
  i582.delay = i583[4]
  i582.duration = i583[5]
  i582.easeType = i583[6]
  i582.easeCurve = new pc.AnimationCurve( { keys_flow: i583[7] } )
  i582.loopType = i583[8]
  i582.loops = i583[9]
  i582.id = i583[10]
  i582.isRelative = !!i583[11]
  i582.isFrom = !!i583[12]
  i582.isIndependentUpdate = !!i583[13]
  i582.autoKill = !!i583[14]
  i582.autoGenerate = !!i583[15]
  i582.isActive = !!i583[16]
  i582.isValid = !!i583[17]
  request.r(i583[18], i583[19], 0, i582, 'target')
  i582.animationType = i583[20]
  i582.targetType = i583[21]
  i582.forcedTargetType = i583[22]
  i582.autoPlay = !!i583[23]
  i582.useTargetAsV3 = !!i583[24]
  i582.endValueFloat = i583[25]
  i582.endValueV3 = new pc.Vec3( i583[26], i583[27], i583[28] )
  i582.endValueV2 = new pc.Vec2( i583[29], i583[30] )
  i582.endValueColor = new pc.Color(i583[31], i583[32], i583[33], i583[34])
  i582.endValueString = i583[35]
  i582.endValueRect = UnityEngine.Rect.MinMaxRect(i583[36], i583[37], i583[38], i583[39])
  request.r(i583[40], i583[41], 0, i582, 'endValueTransform')
  i582.optionalBool0 = !!i583[42]
  i582.optionalBool1 = !!i583[43]
  i582.optionalFloat0 = i583[44]
  i582.optionalInt0 = i583[45]
  i582.optionalRotationMode = i583[46]
  i582.optionalScrambleMode = i583[47]
  i582.optionalShakeRandomnessMode = i583[48]
  i582.optionalString = i583[49]
  i582.updateType = i583[50]
  i582.isSpeedBased = !!i583[51]
  i582.hasOnStart = !!i583[52]
  i582.hasOnPlay = !!i583[53]
  i582.hasOnUpdate = !!i583[54]
  i582.hasOnStepComplete = !!i583[55]
  i582.hasOnComplete = !!i583[56]
  i582.hasOnTweenCreated = !!i583[57]
  i582.hasOnRewind = !!i583[58]
  i582.onStart = request.d('UnityEngine.Events.UnityEvent', i583[59], i582.onStart)
  i582.onPlay = request.d('UnityEngine.Events.UnityEvent', i583[60], i582.onPlay)
  i582.onUpdate = request.d('UnityEngine.Events.UnityEvent', i583[61], i582.onUpdate)
  i582.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i583[62], i582.onStepComplete)
  i582.onComplete = request.d('UnityEngine.Events.UnityEvent', i583[63], i582.onComplete)
  i582.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i583[64], i582.onTweenCreated)
  i582.onRewind = request.d('UnityEngine.Events.UnityEvent', i583[65], i582.onRewind)
  return i582
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i584 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i585 = data
  i584.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i585[0], i584.m_PersistentCalls)
  return i584
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i586 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i587 = data
  request.r(i587[0], i587[1], 0, i586, 'clip')
  request.r(i587[2], i587[3], 0, i586, 'outputAudioMixerGroup')
  i586.playOnAwake = !!i587[4]
  i586.loop = !!i587[5]
  i586.time = i587[6]
  i586.volume = i587[7]
  i586.pitch = i587[8]
  i586.enabled = !!i587[9]
  return i586
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i588 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i589 = data
  request.r(i589[0], i589[1], 0, i588, 'm_ObjectArgument')
  i588.m_ObjectArgumentAssemblyTypeName = i589[2]
  i588.m_IntArgument = i589[3]
  i588.m_FloatArgument = i589[4]
  i588.m_StringArgument = i589[5]
  i588.m_BoolArgument = !!i589[6]
  return i588
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i590 = root || request.c( 'LayoutController' )
  var i591 = data
  request.r(i591[0], i591[1], 0, i590, 'CTA')
  i590.hide = !!i591[2]
  return i590
}

Deserializers["AudioController"] = function (request, data, root) {
  var i592 = root || request.c( 'AudioController' )
  var i593 = data
  request.r(i593[0], i593[1], 0, i592, 'BGM')
  request.r(i593[2], i593[3], 0, i592, 'musicSource')
  request.r(i593[4], i593[5], 0, i592, 'SFXPool')
  return i592
}

Deserializers["LunaController"] = function (request, data, root) {
  var i594 = root || request.c( 'LunaController' )
  var i595 = data
  i594.TimePlay = i595[0]
  i594.CountPlay = i595[1]
  i594.DragCountTime = i595[2]
  i594.AppLovin = !!i595[3]
  i594.IdleHintDelay = i595[4]
  i594.BGColor = new pc.Color(i595[5], i595[6], i595[7], i595[8])
  i594.GameBGColor = new pc.Color(i595[9], i595[10], i595[11], i595[12])
  i594.LevelTextColor = new pc.Color(i595[13], i595[14], i595[15], i595[16])
  i594.TitleTextColor = new pc.Color(i595[17], i595[18], i595[19], i595[20])
  i594.SubBGColor = new pc.Color(i595[21], i595[22], i595[23], i595[24])
  request.r(i595[25], i595[26], 0, i594, 'time')
  request.r(i595[27], i595[28], 0, i594, 'BGImage')
  request.r(i595[29], i595[30], 0, i594, 'GameBGImage')
  request.r(i595[31], i595[32], 0, i594, 'levelText')
  request.r(i595[33], i595[34], 0, i594, 'titleText')
  request.r(i595[35], i595[36], 0, i594, 'subBG')
  request.r(i595[37], i595[38], 0, i594, 'endCard')
  var i597 = i595[39]
  var i596 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i597.length; i += 2) {
  request.r(i597[i + 0], i597[i + 1], 1, i596, '')
  }
  i594.CTA = i596
  i594.count = i595[40]
  return i594
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i600 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i601 = data
  i600.ambientIntensity = i601[0]
  i600.reflectionIntensity = i601[1]
  i600.ambientMode = i601[2]
  i600.ambientLight = new pc.Color(i601[3], i601[4], i601[5], i601[6])
  i600.ambientSkyColor = new pc.Color(i601[7], i601[8], i601[9], i601[10])
  i600.ambientGroundColor = new pc.Color(i601[11], i601[12], i601[13], i601[14])
  i600.ambientEquatorColor = new pc.Color(i601[15], i601[16], i601[17], i601[18])
  i600.fogColor = new pc.Color(i601[19], i601[20], i601[21], i601[22])
  i600.fogEndDistance = i601[23]
  i600.fogStartDistance = i601[24]
  i600.fogDensity = i601[25]
  i600.fog = !!i601[26]
  request.r(i601[27], i601[28], 0, i600, 'skybox')
  i600.fogMode = i601[29]
  var i603 = i601[30]
  var i602 = []
  for(var i = 0; i < i603.length; i += 1) {
    i602.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i603[i + 0]) );
  }
  i600.lightmaps = i602
  i600.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i601[31], i600.lightProbes)
  i600.lightmapsMode = i601[32]
  i600.mixedBakeMode = i601[33]
  i600.environmentLightingMode = i601[34]
  i600.ambientProbe = new pc.SphericalHarmonicsL2(i601[35])
  request.r(i601[36], i601[37], 0, i600, 'customReflection')
  request.r(i601[38], i601[39], 0, i600, 'defaultReflection')
  i600.defaultReflectionMode = i601[40]
  i600.defaultReflectionResolution = i601[41]
  i600.sunLightObjectId = i601[42]
  i600.pixelLightCount = i601[43]
  i600.defaultReflectionHDR = !!i601[44]
  i600.hasLightDataAsset = !!i601[45]
  i600.hasManualGenerate = !!i601[46]
  return i600
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i606 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i607 = data
  request.r(i607[0], i607[1], 0, i606, 'lightmapColor')
  request.r(i607[2], i607[3], 0, i606, 'lightmapDirection')
  request.r(i607[4], i607[5], 0, i606, 'shadowMask')
  return i606
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i608 = root || new UnityEngine.LightProbes()
  var i609 = data
  return i608
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i616 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i617 = data
  var i619 = i617[0]
  var i618 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i619.length; i += 1) {
    i618.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i619[i + 0]));
  }
  i616.ShaderCompilationErrors = i618
  i616.name = i617[1]
  i616.guid = i617[2]
  var i621 = i617[3]
  var i620 = []
  for(var i = 0; i < i621.length; i += 1) {
    i620.push( i621[i + 0] );
  }
  i616.shaderDefinedKeywords = i620
  var i623 = i617[4]
  var i622 = []
  for(var i = 0; i < i623.length; i += 1) {
    i622.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i623[i + 0]) );
  }
  i616.passes = i622
  var i625 = i617[5]
  var i624 = []
  for(var i = 0; i < i625.length; i += 1) {
    i624.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i625[i + 0]) );
  }
  i616.usePasses = i624
  var i627 = i617[6]
  var i626 = []
  for(var i = 0; i < i627.length; i += 1) {
    i626.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i627[i + 0]) );
  }
  i616.defaultParameterValues = i626
  request.r(i617[7], i617[8], 0, i616, 'unityFallbackShader')
  i616.readDepth = !!i617[9]
  i616.hasDepthOnlyPass = !!i617[10]
  i616.isCreatedByShaderGraph = !!i617[11]
  i616.disableBatching = !!i617[12]
  i616.compiled = !!i617[13]
  return i616
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i630 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i631 = data
  i630.shaderName = i631[0]
  i630.errorMessage = i631[1]
  return i630
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i634 = root || new pc.UnityShaderPass()
  var i635 = data
  i634.id = i635[0]
  i634.subShaderIndex = i635[1]
  i634.name = i635[2]
  i634.passType = i635[3]
  i634.grabPassTextureName = i635[4]
  i634.usePass = !!i635[5]
  i634.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i635[6], i634.zTest)
  i634.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i635[7], i634.zWrite)
  i634.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i635[8], i634.culling)
  i634.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i635[9], i634.blending)
  i634.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i635[10], i634.alphaBlending)
  i634.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i635[11], i634.colorWriteMask)
  i634.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i635[12], i634.offsetUnits)
  i634.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i635[13], i634.offsetFactor)
  i634.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i635[14], i634.stencilRef)
  i634.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i635[15], i634.stencilReadMask)
  i634.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i635[16], i634.stencilWriteMask)
  i634.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i635[17], i634.stencilOp)
  i634.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i635[18], i634.stencilOpFront)
  i634.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i635[19], i634.stencilOpBack)
  var i637 = i635[20]
  var i636 = []
  for(var i = 0; i < i637.length; i += 1) {
    i636.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i637[i + 0]) );
  }
  i634.tags = i636
  var i639 = i635[21]
  var i638 = []
  for(var i = 0; i < i639.length; i += 1) {
    i638.push( i639[i + 0] );
  }
  i634.passDefinedKeywords = i638
  var i641 = i635[22]
  var i640 = []
  for(var i = 0; i < i641.length; i += 1) {
    i640.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i641[i + 0]) );
  }
  i634.passDefinedKeywordGroups = i640
  var i643 = i635[23]
  var i642 = []
  for(var i = 0; i < i643.length; i += 1) {
    i642.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i643[i + 0]) );
  }
  i634.variants = i642
  var i645 = i635[24]
  var i644 = []
  for(var i = 0; i < i645.length; i += 1) {
    i644.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i645[i + 0]) );
  }
  i634.excludedVariants = i644
  i634.hasDepthReader = !!i635[25]
  return i634
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i646 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i647 = data
  i646.val = i647[0]
  i646.name = i647[1]
  return i646
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i648 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i649 = data
  i648.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i649[0], i648.src)
  i648.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i649[1], i648.dst)
  i648.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i649[2], i648.op)
  return i648
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i650 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i651 = data
  i650.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i651[0], i650.pass)
  i650.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i651[1], i650.fail)
  i650.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i651[2], i650.zFail)
  i650.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i651[3], i650.comp)
  return i650
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i654 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i655 = data
  i654.name = i655[0]
  i654.value = i655[1]
  return i654
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i658 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i659 = data
  var i661 = i659[0]
  var i660 = []
  for(var i = 0; i < i661.length; i += 1) {
    i660.push( i661[i + 0] );
  }
  i658.keywords = i660
  i658.hasDiscard = !!i659[1]
  return i658
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i664 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i665 = data
  i664.passId = i665[0]
  i664.subShaderIndex = i665[1]
  var i667 = i665[2]
  var i666 = []
  for(var i = 0; i < i667.length; i += 1) {
    i666.push( i667[i + 0] );
  }
  i664.keywords = i666
  i664.vertexProgram = i665[3]
  i664.fragmentProgram = i665[4]
  i664.exportedForWebGl2 = !!i665[5]
  i664.readDepth = !!i665[6]
  return i664
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i670 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i671 = data
  request.r(i671[0], i671[1], 0, i670, 'shader')
  i670.pass = i671[2]
  return i670
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i674 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i675 = data
  i674.name = i675[0]
  i674.type = i675[1]
  i674.value = new pc.Vec4( i675[2], i675[3], i675[4], i675[5] )
  i674.textureValue = i675[6]
  i674.shaderPropertyFlag = i675[7]
  return i674
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i676 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i677 = data
  i676.name = i677[0]
  request.r(i677[1], i677[2], 0, i676, 'texture')
  i676.aabb = i677[3]
  i676.vertices = i677[4]
  i676.triangles = i677[5]
  i676.textureRect = UnityEngine.Rect.MinMaxRect(i677[6], i677[7], i677[8], i677[9])
  i676.packedRect = UnityEngine.Rect.MinMaxRect(i677[10], i677[11], i677[12], i677[13])
  i676.border = new pc.Vec4( i677[14], i677[15], i677[16], i677[17] )
  i676.transparency = i677[18]
  i676.bounds = i677[19]
  i676.pixelsPerUnit = i677[20]
  i676.textureWidth = i677[21]
  i676.textureHeight = i677[22]
  i676.nativeSize = new pc.Vec2( i677[23], i677[24] )
  i676.pivot = new pc.Vec2( i677[25], i677[26] )
  i676.textureRectOffset = new pc.Vec2( i677[27], i677[28] )
  return i676
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i678 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i679 = data
  i678.name = i679[0]
  return i678
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i680 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i681 = data
  i680.name = i681[0]
  i680.ascent = i681[1]
  i680.originalLineHeight = i681[2]
  i680.fontSize = i681[3]
  var i683 = i681[4]
  var i682 = []
  for(var i = 0; i < i683.length; i += 1) {
    i682.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i683[i + 0]) );
  }
  i680.characterInfo = i682
  request.r(i681[5], i681[6], 0, i680, 'texture')
  i680.originalFontSize = i681[7]
  return i680
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i686 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i687 = data
  i686.index = i687[0]
  i686.advance = i687[1]
  i686.bearing = i687[2]
  i686.glyphWidth = i687[3]
  i686.glyphHeight = i687[4]
  i686.minX = i687[5]
  i686.maxX = i687[6]
  i686.minY = i687[7]
  i686.maxY = i687[8]
  i686.uvBottomLeftX = i687[9]
  i686.uvBottomLeftY = i687[10]
  i686.uvBottomRightX = i687[11]
  i686.uvBottomRightY = i687[12]
  i686.uvTopLeftX = i687[13]
  i686.uvTopLeftY = i687[14]
  i686.uvTopRightX = i687[15]
  i686.uvTopRightY = i687[16]
  return i686
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i688 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i689 = data
  i688.name = i689[0]
  i688.bytes64 = i689[1]
  i688.data = i689[2]
  return i688
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i690 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i691 = data
  var i693 = i691[0]
  var i692 = []
  for(var i = 0; i < i693.length; i += 2) {
  request.r(i693[i + 0], i693[i + 1], 2, i692, '')
  }
  i690.atlasAssets = i692
  i690.scale = i691[1]
  request.r(i691[2], i691[3], 0, i690, 'skeletonJSON')
  i690.isUpgradingBlendModeMaterials = !!i691[4]
  i690.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i691[5], i690.blendModeMaterials)
  var i695 = i691[6]
  var i694 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i695.length; i += 2) {
  request.r(i695[i + 0], i695[i + 1], 1, i694, '')
  }
  i690.skeletonDataModifiers = i694
  var i697 = i691[7]
  var i696 = []
  for(var i = 0; i < i697.length; i += 1) {
    i696.push( i697[i + 0] );
  }
  i690.fromAnimation = i696
  var i699 = i691[8]
  var i698 = []
  for(var i = 0; i < i699.length; i += 1) {
    i698.push( i699[i + 0] );
  }
  i690.toAnimation = i698
  i690.duration = i691[9]
  i690.defaultMix = i691[10]
  request.r(i691[11], i691[12], 0, i690, 'controller')
  return i690
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i702 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i703 = data
  i702.applyAdditiveMaterial = !!i703[0]
  var i705 = i703[1]
  var i704 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i705.length; i += 1) {
    i704.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i705[i + 0]));
  }
  i702.additiveMaterials = i704
  var i707 = i703[2]
  var i706 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i707.length; i += 1) {
    i706.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i707[i + 0]));
  }
  i702.multiplyMaterials = i706
  var i709 = i703[3]
  var i708 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i709.length; i += 1) {
    i708.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i709[i + 0]));
  }
  i702.screenMaterials = i708
  i702.requiresBlendModeMaterials = !!i703[4]
  return i702
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i712 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i713 = data
  i712.pageName = i713[0]
  request.r(i713[1], i713[2], 0, i712, 'material')
  return i712
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i716 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i717 = data
  request.r(i717[0], i717[1], 0, i716, 'atlasFile')
  var i719 = i717[2]
  var i718 = []
  for(var i = 0; i < i719.length; i += 2) {
  request.r(i719[i + 0], i719[i + 1], 2, i718, '')
  }
  i716.materials = i718
  i716.textureLoadingMode = i717[3]
  request.r(i717[4], i717[5], 0, i716, 'onDemandTextureLoader')
  return i716
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i722 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i723 = data
  i722.useSafeMode = !!i723[0]
  i722.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i723[1], i722.safeModeOptions)
  i722.timeScale = i723[2]
  i722.unscaledTimeScale = i723[3]
  i722.useSmoothDeltaTime = !!i723[4]
  i722.maxSmoothUnscaledTime = i723[5]
  i722.rewindCallbackMode = i723[6]
  i722.showUnityEditorReport = !!i723[7]
  i722.logBehaviour = i723[8]
  i722.drawGizmos = !!i723[9]
  i722.defaultRecyclable = !!i723[10]
  i722.defaultAutoPlay = i723[11]
  i722.defaultUpdateType = i723[12]
  i722.defaultTimeScaleIndependent = !!i723[13]
  i722.defaultEaseType = i723[14]
  i722.defaultEaseOvershootOrAmplitude = i723[15]
  i722.defaultEasePeriod = i723[16]
  i722.defaultAutoKill = !!i723[17]
  i722.defaultLoopType = i723[18]
  i722.debugMode = !!i723[19]
  i722.debugStoreTargetId = !!i723[20]
  i722.showPreviewPanel = !!i723[21]
  i722.storeSettingsLocation = i723[22]
  i722.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i723[23], i722.modules)
  i722.createASMDEF = !!i723[24]
  i722.showPlayingTweens = !!i723[25]
  i722.showPausedTweens = !!i723[26]
  return i722
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i724 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i725 = data
  i724.logBehaviour = i725[0]
  i724.nestedTweenFailureBehaviour = i725[1]
  return i724
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i726 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i727 = data
  i726.showPanel = !!i727[0]
  i726.audioEnabled = !!i727[1]
  i726.physicsEnabled = !!i727[2]
  i726.physics2DEnabled = !!i727[3]
  i726.spriteEnabled = !!i727[4]
  i726.uiEnabled = !!i727[5]
  i726.textMeshProEnabled = !!i727[6]
  i726.tk2DEnabled = !!i727[7]
  i726.deAudioEnabled = !!i727[8]
  i726.deUnityExtendedEnabled = !!i727[9]
  i726.epoOutlineEnabled = !!i727[10]
  return i726
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i728 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i729 = data
  var i731 = i729[0]
  var i730 = []
  for(var i = 0; i < i731.length; i += 1) {
    i730.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i731[i + 0]) );
  }
  i728.files = i730
  i728.componentToPrefabIds = i729[1]
  return i728
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i734 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i735 = data
  i734.path = i735[0]
  request.r(i735[1], i735[2], 0, i734, 'unityObject')
  return i734
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i736 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i737 = data
  var i739 = i737[0]
  var i738 = []
  for(var i = 0; i < i739.length; i += 1) {
    i738.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i739[i + 0]) );
  }
  i736.scriptsExecutionOrder = i738
  var i741 = i737[1]
  var i740 = []
  for(var i = 0; i < i741.length; i += 1) {
    i740.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i741[i + 0]) );
  }
  i736.sortingLayers = i740
  var i743 = i737[2]
  var i742 = []
  for(var i = 0; i < i743.length; i += 1) {
    i742.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i743[i + 0]) );
  }
  i736.cullingLayers = i742
  i736.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i737[3], i736.timeSettings)
  i736.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i737[4], i736.physicsSettings)
  i736.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i737[5], i736.physics2DSettings)
  i736.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i737[6], i736.qualitySettings)
  i736.enableRealtimeShadows = !!i737[7]
  i736.enableAutoInstancing = !!i737[8]
  i736.enableStaticBatching = !!i737[9]
  i736.enableDynamicBatching = !!i737[10]
  i736.usePreservativeDynamicBatching = !!i737[11]
  i736.lightmapEncodingQuality = i737[12]
  i736.desiredColorSpace = i737[13]
  var i745 = i737[14]
  var i744 = []
  for(var i = 0; i < i745.length; i += 1) {
    i744.push( i745[i + 0] );
  }
  i736.allTags = i744
  return i736
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i748 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i749 = data
  i748.name = i749[0]
  i748.value = i749[1]
  return i748
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i752 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i753 = data
  i752.id = i753[0]
  i752.name = i753[1]
  i752.value = i753[2]
  return i752
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i756 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i757 = data
  i756.id = i757[0]
  i756.name = i757[1]
  return i756
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i758 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i759 = data
  i758.fixedDeltaTime = i759[0]
  i758.maximumDeltaTime = i759[1]
  i758.timeScale = i759[2]
  i758.maximumParticleTimestep = i759[3]
  return i758
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i760 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i761 = data
  i760.gravity = new pc.Vec3( i761[0], i761[1], i761[2] )
  i760.defaultSolverIterations = i761[3]
  i760.bounceThreshold = i761[4]
  i760.autoSyncTransforms = !!i761[5]
  i760.autoSimulation = !!i761[6]
  var i763 = i761[7]
  var i762 = []
  for(var i = 0; i < i763.length; i += 1) {
    i762.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i763[i + 0]) );
  }
  i760.collisionMatrix = i762
  return i760
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i766 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i767 = data
  i766.enabled = !!i767[0]
  i766.layerId = i767[1]
  i766.otherLayerId = i767[2]
  return i766
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i768 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i769 = data
  request.r(i769[0], i769[1], 0, i768, 'material')
  i768.gravity = new pc.Vec2( i769[2], i769[3] )
  i768.positionIterations = i769[4]
  i768.velocityIterations = i769[5]
  i768.velocityThreshold = i769[6]
  i768.maxLinearCorrection = i769[7]
  i768.maxAngularCorrection = i769[8]
  i768.maxTranslationSpeed = i769[9]
  i768.maxRotationSpeed = i769[10]
  i768.baumgarteScale = i769[11]
  i768.baumgarteTOIScale = i769[12]
  i768.timeToSleep = i769[13]
  i768.linearSleepTolerance = i769[14]
  i768.angularSleepTolerance = i769[15]
  i768.defaultContactOffset = i769[16]
  i768.autoSimulation = !!i769[17]
  i768.queriesHitTriggers = !!i769[18]
  i768.queriesStartInColliders = !!i769[19]
  i768.callbacksOnDisable = !!i769[20]
  i768.reuseCollisionCallbacks = !!i769[21]
  i768.autoSyncTransforms = !!i769[22]
  var i771 = i769[23]
  var i770 = []
  for(var i = 0; i < i771.length; i += 1) {
    i770.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i771[i + 0]) );
  }
  i768.collisionMatrix = i770
  return i768
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i774 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i775 = data
  i774.enabled = !!i775[0]
  i774.layerId = i775[1]
  i774.otherLayerId = i775[2]
  return i774
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i776 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i777 = data
  var i779 = i777[0]
  var i778 = []
  for(var i = 0; i < i779.length; i += 1) {
    i778.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i779[i + 0]) );
  }
  i776.qualityLevels = i778
  var i781 = i777[1]
  var i780 = []
  for(var i = 0; i < i781.length; i += 1) {
    i780.push( i781[i + 0] );
  }
  i776.names = i780
  i776.shadows = i777[2]
  i776.anisotropicFiltering = i777[3]
  i776.antiAliasing = i777[4]
  i776.lodBias = i777[5]
  i776.shadowCascades = i777[6]
  i776.shadowDistance = i777[7]
  i776.shadowmaskMode = i777[8]
  i776.shadowProjection = i777[9]
  i776.shadowResolution = i777[10]
  i776.softParticles = !!i777[11]
  i776.softVegetation = !!i777[12]
  i776.activeColorSpace = i777[13]
  i776.desiredColorSpace = i777[14]
  i776.masterTextureLimit = i777[15]
  i776.maxQueuedFrames = i777[16]
  i776.particleRaycastBudget = i777[17]
  i776.pixelLightCount = i777[18]
  i776.realtimeReflectionProbes = !!i777[19]
  i776.shadowCascade2Split = i777[20]
  i776.shadowCascade4Split = new pc.Vec3( i777[21], i777[22], i777[23] )
  i776.streamingMipmapsActive = !!i777[24]
  i776.vSyncCount = i777[25]
  i776.asyncUploadBufferSize = i777[26]
  i776.asyncUploadTimeSlice = i777[27]
  i776.billboardsFaceCameraPosition = !!i777[28]
  i776.shadowNearPlaneOffset = i777[29]
  i776.streamingMipmapsMemoryBudget = i777[30]
  i776.maximumLODLevel = i777[31]
  i776.streamingMipmapsAddAllCameras = !!i777[32]
  i776.streamingMipmapsMaxLevelReduction = i777[33]
  i776.streamingMipmapsRenderersPerFrame = i777[34]
  i776.resolutionScalingFixedDPIFactor = i777[35]
  i776.streamingMipmapsMaxFileIORequests = i777[36]
  i776.currentQualityLevel = i777[37]
  return i776
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"36":[37],"38":[37],"39":[37],"40":[37],"41":[37],"42":[37],"43":[44],"45":[2],"46":[47],"48":[47],"49":[47],"50":[47],"51":[47],"52":[47],"53":[54],"55":[54],"56":[54],"57":[54],"58":[54],"59":[54],"60":[54],"61":[54],"62":[54],"63":[54],"64":[54],"65":[54],"66":[54],"67":[2],"68":[69],"70":[71],"72":[71],"8":[7],"73":[20],"74":[75],"76":[7],"77":[11,7],"78":[69],"20":[11,7],"79":[80,69],"81":[69],"82":[69,83],"84":[47],"85":[54],"86":[75],"87":[88],"89":[90],"91":[2],"92":[93],"94":[7],"95":[69,7],"96":[7,11],"97":[7],"98":[11,7],"99":[69],"100":[11,7],"101":[7],"102":[103],"104":[103],"105":[103],"106":[7],"107":[7],"10":[8],"12":[11,7],"108":[7],"9":[8],"109":[7],"110":[7],"111":[7],"112":[7],"113":[7],"114":[7],"115":[7],"17":[7],"116":[7],"117":[11,7],"118":[7],"119":[7],"120":[7],"16":[7],"13":[11,7],"121":[7],"122":[5],"123":[5],"6":[5],"124":[5],"125":[2],"126":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","UnityEngine.MonoBehaviour","TeaGameController","Spine.Unity.SkeletonGraphic","UnityEngine.AudioClip","UnityEngine.GameObject","UnityEngine.UI.Button","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","UnityEngine.CanvasGroup","DG.Tweening.DOTweenAnimation","UnityEngine.AudioSource","LayoutController","AudioController","UnityEngine.Transform","LunaController","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonSubmeshGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonRenderer","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "08/04/2026 10:21:04";

Deserializers.lunaDaysRunning = "147.7";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_HuyNQ_TPBT_V04_NgocNDL";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1926";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4836";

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

Deserializers.buildID = "1411c019-ff3c-4e38-a21b-c819404bdc5a";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

