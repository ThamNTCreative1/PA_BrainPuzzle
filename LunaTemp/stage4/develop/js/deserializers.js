var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i388 = root || request.c( 'UnityEngine.JointSpring' )
  var i389 = data
  i388.spring = i389[0]
  i388.damper = i389[1]
  i388.targetPosition = i389[2]
  return i388
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i390 = root || request.c( 'UnityEngine.JointMotor' )
  var i391 = data
  i390.m_TargetVelocity = i391[0]
  i390.m_Force = i391[1]
  i390.m_FreeSpin = i391[2]
  return i390
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i392 = root || request.c( 'UnityEngine.JointLimits' )
  var i393 = data
  i392.m_Min = i393[0]
  i392.m_Max = i393[1]
  i392.m_Bounciness = i393[2]
  i392.m_BounceMinVelocity = i393[3]
  i392.m_ContactDistance = i393[4]
  i392.minBounce = i393[5]
  i392.maxBounce = i393[6]
  return i392
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i394 = root || request.c( 'UnityEngine.JointDrive' )
  var i395 = data
  i394.m_PositionSpring = i395[0]
  i394.m_PositionDamper = i395[1]
  i394.m_MaximumForce = i395[2]
  i394.m_UseAcceleration = i395[3]
  return i394
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i396 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i397 = data
  i396.m_Spring = i397[0]
  i396.m_Damper = i397[1]
  return i396
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i398 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i399 = data
  i398.m_Limit = i399[0]
  i398.m_Bounciness = i399[1]
  i398.m_ContactDistance = i399[2]
  return i398
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i400 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i401 = data
  i400.m_ExtremumSlip = i401[0]
  i400.m_ExtremumValue = i401[1]
  i400.m_AsymptoteSlip = i401[2]
  i400.m_AsymptoteValue = i401[3]
  i400.m_Stiffness = i401[4]
  return i400
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i402 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i403 = data
  i402.m_LowerAngle = i403[0]
  i402.m_UpperAngle = i403[1]
  return i402
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i404 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i405 = data
  i404.m_MotorSpeed = i405[0]
  i404.m_MaximumMotorTorque = i405[1]
  return i404
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i406 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i407 = data
  i406.m_DampingRatio = i407[0]
  i406.m_Frequency = i407[1]
  i406.m_Angle = i407[2]
  return i406
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i408 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i409 = data
  i408.m_LowerTranslation = i409[0]
  i408.m_UpperTranslation = i409[1]
  return i408
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i410 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i411 = data
  i410.name = i411[0]
  i410.width = i411[1]
  i410.height = i411[2]
  i410.mipmapCount = i411[3]
  i410.anisoLevel = i411[4]
  i410.filterMode = i411[5]
  i410.hdr = !!i411[6]
  i410.format = i411[7]
  i410.wrapMode = i411[8]
  i410.alphaIsTransparency = !!i411[9]
  i410.alphaSource = i411[10]
  i410.graphicsFormat = i411[11]
  i410.sRGBTexture = !!i411[12]
  i410.desiredColorSpace = i411[13]
  i410.wrapU = i411[14]
  i410.wrapV = i411[15]
  return i410
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i412 = root || new pc.UnityMaterial()
  var i413 = data
  i412.name = i413[0]
  request.r(i413[1], i413[2], 0, i412, 'shader')
  i412.renderQueue = i413[3]
  i412.enableInstancing = !!i413[4]
  var i415 = i413[5]
  var i414 = []
  for(var i = 0; i < i415.length; i += 1) {
    i414.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i415[i + 0]) );
  }
  i412.floatParameters = i414
  var i417 = i413[6]
  var i416 = []
  for(var i = 0; i < i417.length; i += 1) {
    i416.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i417[i + 0]) );
  }
  i412.colorParameters = i416
  var i419 = i413[7]
  var i418 = []
  for(var i = 0; i < i419.length; i += 1) {
    i418.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i419[i + 0]) );
  }
  i412.vectorParameters = i418
  var i421 = i413[8]
  var i420 = []
  for(var i = 0; i < i421.length; i += 1) {
    i420.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i421[i + 0]) );
  }
  i412.textureParameters = i420
  var i423 = i413[9]
  var i422 = []
  for(var i = 0; i < i423.length; i += 1) {
    i422.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i423[i + 0]) );
  }
  i412.materialFlags = i422
  return i412
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i426 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i427 = data
  i426.name = i427[0]
  i426.value = i427[1]
  return i426
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i430 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i431 = data
  i430.name = i431[0]
  i430.value = new pc.Color(i431[1], i431[2], i431[3], i431[4])
  return i430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i435 = data
  i434.name = i435[0]
  i434.value = new pc.Vec4( i435[1], i435[2], i435[3], i435[4] )
  return i434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i438 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i439 = data
  i438.name = i439[0]
  request.r(i439[1], i439[2], 0, i438, 'value')
  return i438
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i442 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i443 = data
  i442.name = i443[0]
  i442.enabled = !!i443[1]
  return i442
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i444 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i445 = data
  i444.name = i445[0]
  i444.index = i445[1]
  i444.startup = !!i445[2]
  return i444
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i447 = data
  i446.aspect = i447[0]
  i446.orthographic = !!i447[1]
  i446.orthographicSize = i447[2]
  i446.backgroundColor = new pc.Color(i447[3], i447[4], i447[5], i447[6])
  i446.nearClipPlane = i447[7]
  i446.farClipPlane = i447[8]
  i446.fieldOfView = i447[9]
  i446.depth = i447[10]
  i446.clearFlags = i447[11]
  i446.cullingMask = i447[12]
  i446.rect = i447[13]
  request.r(i447[14], i447[15], 0, i446, 'targetTexture')
  i446.usePhysicalProperties = !!i447[16]
  i446.focalLength = i447[17]
  i446.sensorSize = new pc.Vec2( i447[18], i447[19] )
  i446.lensShift = new pc.Vec2( i447[20], i447[21] )
  i446.gateFit = i447[22]
  i446.commandBufferCount = i447[23]
  i446.cameraType = i447[24]
  i446.enabled = !!i447[25]
  return i446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i448 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i449 = data
  i448.name = i449[0]
  i448.tagId = i449[1]
  i448.enabled = !!i449[2]
  i448.isStatic = !!i449[3]
  i448.layer = i449[4]
  return i448
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i450 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i451 = data
  request.r(i451[0], i451[1], 0, i450, 'm_FirstSelected')
  i450.m_sendNavigationEvents = !!i451[2]
  i450.m_DragThreshold = i451[3]
  return i450
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i452 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i453 = data
  i452.m_HorizontalAxis = i453[0]
  i452.m_VerticalAxis = i453[1]
  i452.m_SubmitButton = i453[2]
  i452.m_CancelButton = i453[3]
  i452.m_InputActionsPerSecond = i453[4]
  i452.m_RepeatDelay = i453[5]
  i452.m_ForceModuleActive = !!i453[6]
  i452.m_SendPointerHoverToParent = !!i453[7]
  return i452
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i454 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i455 = data
  i454.pivot = new pc.Vec2( i455[0], i455[1] )
  i454.anchorMin = new pc.Vec2( i455[2], i455[3] )
  i454.anchorMax = new pc.Vec2( i455[4], i455[5] )
  i454.sizeDelta = new pc.Vec2( i455[6], i455[7] )
  i454.anchoredPosition3D = new pc.Vec3( i455[8], i455[9], i455[10] )
  i454.rotation = new pc.Quat(i455[11], i455[12], i455[13], i455[14])
  i454.scale = new pc.Vec3( i455[15], i455[16], i455[17] )
  return i454
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i456 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i457 = data
  i456.planeDistance = i457[0]
  i456.referencePixelsPerUnit = i457[1]
  i456.isFallbackOverlay = !!i457[2]
  i456.renderMode = i457[3]
  i456.renderOrder = i457[4]
  i456.sortingLayerName = i457[5]
  i456.sortingOrder = i457[6]
  i456.scaleFactor = i457[7]
  request.r(i457[8], i457[9], 0, i456, 'worldCamera')
  i456.overrideSorting = !!i457[10]
  i456.pixelPerfect = !!i457[11]
  i456.targetDisplay = i457[12]
  i456.overridePixelPerfect = !!i457[13]
  i456.enabled = !!i457[14]
  return i456
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i458 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i459 = data
  i458.m_UiScaleMode = i459[0]
  i458.m_ReferencePixelsPerUnit = i459[1]
  i458.m_ScaleFactor = i459[2]
  i458.m_ReferenceResolution = new pc.Vec2( i459[3], i459[4] )
  i458.m_ScreenMatchMode = i459[5]
  i458.m_MatchWidthOrHeight = i459[6]
  i458.m_PhysicalUnit = i459[7]
  i458.m_FallbackScreenDPI = i459[8]
  i458.m_DefaultSpriteDPI = i459[9]
  i458.m_DynamicPixelsPerUnit = i459[10]
  i458.m_PresetInfoIsWorld = !!i459[11]
  return i458
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i460 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i461 = data
  i460.m_IgnoreReversedGraphics = !!i461[0]
  i460.m_BlockingObjects = i461[1]
  i460.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i461[2] )
  return i460
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i462 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i463 = data
  i462.cullTransparentMesh = !!i463[0]
  return i462
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i464 = root || request.c( 'UnityEngine.UI.Image' )
  var i465 = data
  request.r(i465[0], i465[1], 0, i464, 'm_Sprite')
  i464.m_Type = i465[2]
  i464.m_PreserveAspect = !!i465[3]
  i464.m_FillCenter = !!i465[4]
  i464.m_FillMethod = i465[5]
  i464.m_FillAmount = i465[6]
  i464.m_FillClockwise = !!i465[7]
  i464.m_FillOrigin = i465[8]
  i464.m_UseSpriteMesh = !!i465[9]
  i464.m_PixelsPerUnitMultiplier = i465[10]
  request.r(i465[11], i465[12], 0, i464, 'm_Material')
  i464.m_Maskable = !!i465[13]
  i464.m_Color = new pc.Color(i465[14], i465[15], i465[16], i465[17])
  i464.m_RaycastTarget = !!i465[18]
  i464.m_RaycastPadding = new pc.Vec4( i465[19], i465[20], i465[21], i465[22] )
  return i464
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i466 = root || request.c( 'UnityEngine.UI.Text' )
  var i467 = data
  i466.m_FontData = request.d('UnityEngine.UI.FontData', i467[0], i466.m_FontData)
  i466.m_Text = i467[1]
  request.r(i467[2], i467[3], 0, i466, 'm_Material')
  i466.m_Maskable = !!i467[4]
  i466.m_Color = new pc.Color(i467[5], i467[6], i467[7], i467[8])
  i466.m_RaycastTarget = !!i467[9]
  i466.m_RaycastPadding = new pc.Vec4( i467[10], i467[11], i467[12], i467[13] )
  return i466
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i468 = root || request.c( 'UnityEngine.UI.FontData' )
  var i469 = data
  request.r(i469[0], i469[1], 0, i468, 'm_Font')
  i468.m_FontSize = i469[2]
  i468.m_FontStyle = i469[3]
  i468.m_BestFit = !!i469[4]
  i468.m_MinSize = i469[5]
  i468.m_MaxSize = i469[6]
  i468.m_Alignment = i469[7]
  i468.m_AlignByGeometry = !!i469[8]
  i468.m_RichText = !!i469[9]
  i468.m_HorizontalOverflow = i469[10]
  i468.m_VerticalOverflow = i469[11]
  i468.m_LineSpacing = i469[12]
  return i468
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i470 = root || request.c( 'UnityEngine.UI.Slider' )
  var i471 = data
  request.r(i471[0], i471[1], 0, i470, 'm_FillRect')
  request.r(i471[2], i471[3], 0, i470, 'm_HandleRect')
  i470.m_Direction = i471[4]
  i470.m_MinValue = i471[5]
  i470.m_MaxValue = i471[6]
  i470.m_WholeNumbers = !!i471[7]
  i470.m_Value = i471[8]
  i470.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i471[9], i470.m_OnValueChanged)
  i470.m_Navigation = request.d('UnityEngine.UI.Navigation', i471[10], i470.m_Navigation)
  i470.m_Transition = i471[11]
  i470.m_Colors = request.d('UnityEngine.UI.ColorBlock', i471[12], i470.m_Colors)
  i470.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i471[13], i470.m_SpriteState)
  i470.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i471[14], i470.m_AnimationTriggers)
  i470.m_Interactable = !!i471[15]
  request.r(i471[16], i471[17], 0, i470, 'm_TargetGraphic')
  return i470
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i472 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i473 = data
  i472.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i473[0], i472.m_PersistentCalls)
  return i472
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i474 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i475 = data
  var i477 = i475[0]
  var i476 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i477.length; i += 1) {
    i476.add(request.d('UnityEngine.Events.PersistentCall', i477[i + 0]));
  }
  i474.m_Calls = i476
  return i474
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i480 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i481 = data
  request.r(i481[0], i481[1], 0, i480, 'm_Target')
  i480.m_TargetAssemblyTypeName = i481[2]
  i480.m_MethodName = i481[3]
  i480.m_Mode = i481[4]
  i480.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i481[5], i480.m_Arguments)
  i480.m_CallState = i481[6]
  return i480
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i482 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i483 = data
  i482.m_Mode = i483[0]
  i482.m_WrapAround = !!i483[1]
  request.r(i483[2], i483[3], 0, i482, 'm_SelectOnUp')
  request.r(i483[4], i483[5], 0, i482, 'm_SelectOnDown')
  request.r(i483[6], i483[7], 0, i482, 'm_SelectOnLeft')
  request.r(i483[8], i483[9], 0, i482, 'm_SelectOnRight')
  return i482
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i484 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i485 = data
  i484.m_NormalColor = new pc.Color(i485[0], i485[1], i485[2], i485[3])
  i484.m_HighlightedColor = new pc.Color(i485[4], i485[5], i485[6], i485[7])
  i484.m_PressedColor = new pc.Color(i485[8], i485[9], i485[10], i485[11])
  i484.m_SelectedColor = new pc.Color(i485[12], i485[13], i485[14], i485[15])
  i484.m_DisabledColor = new pc.Color(i485[16], i485[17], i485[18], i485[19])
  i484.m_ColorMultiplier = i485[20]
  i484.m_FadeDuration = i485[21]
  return i484
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i486 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i487 = data
  request.r(i487[0], i487[1], 0, i486, 'm_HighlightedSprite')
  request.r(i487[2], i487[3], 0, i486, 'm_PressedSprite')
  request.r(i487[4], i487[5], 0, i486, 'm_SelectedSprite')
  request.r(i487[6], i487[7], 0, i486, 'm_DisabledSprite')
  return i486
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i488 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i489 = data
  i488.m_NormalTrigger = i489[0]
  i488.m_HighlightedTrigger = i489[1]
  i488.m_PressedTrigger = i489[2]
  i488.m_SelectedTrigger = i489[3]
  i488.m_DisabledTrigger = i489[4]
  return i488
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i490 = root || request.c( 'UnityEngine.UI.Mask' )
  var i491 = data
  i490.m_ShowMaskGraphic = !!i491[0]
  return i490
}

Deserializers["DriveGameController"] = function (request, data, root) {
  var i492 = root || request.c( 'DriveGameController' )
  var i493 = data
  request.r(i493[0], i493[1], 0, i492, 'LevelRoot')
  request.r(i493[2], i493[3], 0, i492, 'DragLayer')
  var i495 = i493[4]
  var i494 = new (System.Collections.Generic.List$1(Bridge.ns('DriveStep')))
  for(var i = 0; i < i495.length; i += 1) {
    i494.add(request.d('DriveStep', i495[i + 0]));
  }
  i492.Steps = i494
  i492.ReturnTime = i493[5]
  i492.BaseSkin = i493[6]
  i492.StrictOrder = !!i493[7]
  var i497 = i493[8]
  var i496 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i497.length; i += 2) {
  request.r(i497[i + 0], i497[i + 1], 1, i496, '')
  }
  i492.DragPool = i496
  request.r(i493[9], i493[10], 0, i492, 'CurrentStepText')
  request.r(i493[11], i493[12], 0, i492, 'MaxStepText')
  request.r(i493[13], i493[14], 0, i492, 'Slider')
  i492.FillSliderByProgress = !!i493[15]
  request.r(i493[16], i493[17], 0, i492, 'WinFrame')
  request.r(i493[18], i493[19], 0, i492, 'FailFrame')
  i492.WinDelay = i493[20]
  i492.FailDelay = i493[21]
  request.r(i493[22], i493[23], 0, i492, 'HintButton')
  request.r(i493[24], i493[25], 0, i492, 'HintCountText')
  i492.HintCount = i493[26]
  request.r(i493[27], i493[28], 0, i492, 'Hand')
  i492.TutorialStepIndex = i493[29]
  i492.DragCountTime = i493[30]
  i492.IdleHintDelay = i493[31]
  request.r(i493[32], i493[33], 0, i492, 'DefaultPickupSfx')
  i492.ComicBlockTime = i493[34]
  i492.ComicChatDelays = i493[35]
  i492.ComicBgFade = i493[36]
  i492.ComicChatPop = i493[37]
  i492.ComicEndDelay = i493[38]
  i492.WinNoComicTime = i493[39]
  return i492
}

Deserializers["DriveStep"] = function (request, data, root) {
  var i500 = root || request.c( 'DriveStep' )
  var i501 = data
  i500.Name = i501[0]
  i500.IsTap = !!i501[1]
  request.r(i501[2], i501[3], 0, i500, 'Drag')
  request.r(i501[4], i501[5], 0, i500, 'Target')
  i500.LockTime = i501[6]
  var i503 = i501[7]
  var i502 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i503.length; i += 2) {
  request.r(i503[i + 0], i503[i + 1], 1, i502, '')
  }
  i500.ShowWhileDragging = i502
  var i505 = i501[8]
  var i504 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i505.length; i += 2) {
  request.r(i505[i + 0], i505[i + 1], 1, i504, '')
  }
  i500.HideWhileDragging = i504
  request.r(i501[9], i501[10], 0, i500, 'PickupSkeleton')
  i500.PickupAnim = i501[11]
  i500.RestoreAnim = i501[12]
  i500.PickupSkin = i501[13]
  i500.RestoreSkin = i501[14]
  var i507 = i501[15]
  var i506 = new (System.Collections.Generic.List$1(Bridge.ns('DriveToggle')))
  for(var i = 0; i < i507.length; i += 1) {
    i506.add(request.d('DriveToggle', i507[i + 0]));
  }
  i500.Toggles = i506
  var i509 = i501[16]
  var i508 = new (System.Collections.Generic.List$1(Bridge.ns('DriveAnim')))
  for(var i = 0; i < i509.length; i += 1) {
    i508.add(request.d('DriveAnim', i509[i + 0]));
  }
  i500.Anims = i508
  var i511 = i501[17]
  var i510 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSkinPart')))
  for(var i = 0; i < i511.length; i += 1) {
    i510.add(request.d('DriveSkinPart', i511[i + 0]));
  }
  i500.SkinParts = i510
  var i513 = i501[18]
  var i512 = new (System.Collections.Generic.List$1(Bridge.ns('DriveFade')))
  for(var i = 0; i < i513.length; i += 1) {
    i512.add(request.d('DriveFade', i513[i + 0]));
  }
  i500.Fades = i512
  var i515 = i501[19]
  var i514 = new (System.Collections.Generic.List$1(Bridge.ns('DriveMove')))
  for(var i = 0; i < i515.length; i += 1) {
    i514.add(request.d('DriveMove', i515[i + 0]));
  }
  i500.Moves = i514
  var i517 = i501[20]
  var i516 = new (System.Collections.Generic.List$1(Bridge.ns('DriveScale')))
  for(var i = 0; i < i517.length; i += 1) {
    i516.add(request.d('DriveScale', i517[i + 0]));
  }
  i500.Scales = i516
  var i519 = i501[21]
  var i518 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSfx')))
  for(var i = 0; i < i519.length; i += 1) {
    i518.add(request.d('DriveSfx', i519[i + 0]));
  }
  i500.Sfx = i518
  return i500
}

Deserializers["DriveToggle"] = function (request, data, root) {
  var i524 = root || request.c( 'DriveToggle' )
  var i525 = data
  request.r(i525[0], i525[1], 0, i524, 'Target')
  i524.On = !!i525[2]
  i524.Delay = i525[3]
  return i524
}

Deserializers["DriveAnim"] = function (request, data, root) {
  var i528 = root || request.c( 'DriveAnim' )
  var i529 = data
  request.r(i529[0], i529[1], 0, i528, 'Skeleton')
  i528.Delay = i529[2]
  i528.Anim = i529[3]
  i528.Time = i529[4]
  i528.Then = i529[5]
  i528.ThenTime = i529[6]
  i528.Next = i529[7]
  i528.Once = !!i529[8]
  return i528
}

Deserializers["DriveSkinPart"] = function (request, data, root) {
  var i532 = root || request.c( 'DriveSkinPart' )
  var i533 = data
  request.r(i533[0], i533[1], 0, i532, 'Skeleton')
  i532.Part = i533[2]
  i532.Wear = !!i533[3]
  i532.Delay = i533[4]
  return i532
}

Deserializers["DriveFade"] = function (request, data, root) {
  var i536 = root || request.c( 'DriveFade' )
  var i537 = data
  request.r(i537[0], i537[1], 0, i536, 'Target')
  i536.Delay = i537[2]
  i536.Duration = i537[3]
  i536.To = i537[4]
  return i536
}

Deserializers["DriveMove"] = function (request, data, root) {
  var i540 = root || request.c( 'DriveMove' )
  var i541 = data
  request.r(i541[0], i541[1], 0, i540, 'Target')
  i540.Delay = i541[2]
  i540.To = new pc.Vec2( i541[3], i541[4] )
  i540.Duration = i541[5]
  i540.Ease = i541[6]
  return i540
}

Deserializers["DriveScale"] = function (request, data, root) {
  var i544 = root || request.c( 'DriveScale' )
  var i545 = data
  request.r(i545[0], i545[1], 0, i544, 'Target')
  i544.Delay = i545[2]
  i544.To = new pc.Vec3( i545[3], i545[4], i545[5] )
  i544.Duration = i545[6]
  i544.Ease = i545[7]
  return i544
}

Deserializers["DriveSfx"] = function (request, data, root) {
  var i548 = root || request.c( 'DriveSfx' )
  var i549 = data
  request.r(i549[0], i549[1], 0, i548, 'Clip')
  i548.Delay = i549[2]
  return i548
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i552 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i553 = data
  request.r(i553[0], i553[1], 0, i552, 'skeletonDataAsset')
  request.r(i553[2], i553[3], 0, i552, 'additiveMaterial')
  request.r(i553[4], i553[5], 0, i552, 'multiplyMaterial')
  request.r(i553[6], i553[7], 0, i552, 'screenMaterial')
  i552.forceAdditiveMaterial = !!i553[8]
  i552.initialSkinName = i553[9]
  i552.initialFlipX = !!i553[10]
  i552.initialFlipY = !!i553[11]
  i552.startingAnimation = i553[12]
  i552.startingLoop = !!i553[13]
  i552.timeScale = i553[14]
  i552.freeze = !!i553[15]
  i552.layoutScaleMode = i553[16]
  i552.updateWhenInvisible = i553[17]
  i552.allowMultipleCanvasRenderers = !!i553[18]
  var i555 = i553[19]
  var i554 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i555.length; i += 2) {
  request.r(i555[i + 0], i555[i + 1], 1, i554, '')
  }
  i552.canvasRenderers = i554
  i552.enableSeparatorSlots = !!i553[20]
  i552.updateSeparatorPartLocation = !!i553[21]
  i552.updateSeparatorPartScale = !!i553[22]
  i552.disableMeshAssignmentOnOverride = !!i553[23]
  i552.m_SkeletonColor = new pc.Color(i553[24], i553[25], i553[26], i553[27])
  i552.referenceSize = new pc.Vec2( i553[28], i553[29] )
  i552.pivotOffset = new pc.Vec2( i553[30], i553[31] )
  i552.referenceScale = i553[32]
  i552.layoutScale = i553[33]
  i552.rectTransformSize = new pc.Vec2( i553[34], i553[35] )
  i552.editReferenceRect = !!i553[36]
  var i557 = i553[37]
  var i556 = []
  for(var i = 0; i < i557.length; i += 1) {
    i556.push( i557[i + 0] );
  }
  i552.separatorSlotNames = i556
  var i559 = i553[38]
  var i558 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i559.length; i += 2) {
  request.r(i559[i + 0], i559[i + 1], 1, i558, '')
  }
  i552.separatorParts = i558
  i552.physicsPositionInheritanceFactor = new pc.Vec2( i553[39], i553[40] )
  i552.physicsRotationInheritanceFactor = i553[41]
  request.r(i553[42], i553[43], 0, i552, 'physicsMovementRelativeTo')
  i552.meshGenerator = request.d('Spine.Unity.MeshGenerator', i553[44], i552.meshGenerator)
  i552.updateTiming = i553[45]
  i552.unscaledTime = !!i553[46]
  request.r(i553[47], i553[48], 0, i552, 'm_Material')
  i552.m_Maskable = !!i553[49]
  i552.m_Color = new pc.Color(i553[50], i553[51], i553[52], i553[53])
  i552.m_RaycastTarget = !!i553[54]
  i552.m_RaycastPadding = new pc.Vec4( i553[55], i553[56], i553[57], i553[58] )
  return i552
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i566 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i567 = data
  i566.settings = request.d('Spine.Unity.MeshGenerator+Settings', i567[0], i566.settings)
  return i566
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i568 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i569 = data
  i568.useClipping = !!i569[0]
  i568.zSpacing = i569[1]
  i568.tintBlack = !!i569[2]
  i568.canvasGroupCompatible = !!i569[3]
  i568.pmaVertexColors = !!i569[4]
  i568.addNormals = !!i569[5]
  i568.calculateTangents = !!i569[6]
  i568.immutableTriangles = !!i569[7]
  return i568
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i570 = root || request.c( 'UnityEngine.UI.Button' )
  var i571 = data
  i570.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i571[0], i570.m_OnClick)
  i570.m_Navigation = request.d('UnityEngine.UI.Navigation', i571[1], i570.m_Navigation)
  i570.m_Transition = i571[2]
  i570.m_Colors = request.d('UnityEngine.UI.ColorBlock', i571[3], i570.m_Colors)
  i570.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i571[4], i570.m_SpriteState)
  i570.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i571[5], i570.m_AnimationTriggers)
  i570.m_Interactable = !!i571[6]
  request.r(i571[7], i571[8], 0, i570, 'm_TargetGraphic')
  return i570
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i572 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i573 = data
  i572.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i573[0], i572.m_PersistentCalls)
  return i572
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i574 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i575 = data
  i574.targetIsSelf = !!i575[0]
  request.r(i575[1], i575[2], 0, i574, 'targetGO')
  i574.tweenTargetIsTargetGO = !!i575[3]
  i574.delay = i575[4]
  i574.duration = i575[5]
  i574.easeType = i575[6]
  i574.easeCurve = new pc.AnimationCurve( { keys_flow: i575[7] } )
  i574.loopType = i575[8]
  i574.loops = i575[9]
  i574.id = i575[10]
  i574.isRelative = !!i575[11]
  i574.isFrom = !!i575[12]
  i574.isIndependentUpdate = !!i575[13]
  i574.autoKill = !!i575[14]
  i574.autoGenerate = !!i575[15]
  i574.isActive = !!i575[16]
  i574.isValid = !!i575[17]
  request.r(i575[18], i575[19], 0, i574, 'target')
  i574.animationType = i575[20]
  i574.targetType = i575[21]
  i574.forcedTargetType = i575[22]
  i574.autoPlay = !!i575[23]
  i574.useTargetAsV3 = !!i575[24]
  i574.endValueFloat = i575[25]
  i574.endValueV3 = new pc.Vec3( i575[26], i575[27], i575[28] )
  i574.endValueV2 = new pc.Vec2( i575[29], i575[30] )
  i574.endValueColor = new pc.Color(i575[31], i575[32], i575[33], i575[34])
  i574.endValueString = i575[35]
  i574.endValueRect = UnityEngine.Rect.MinMaxRect(i575[36], i575[37], i575[38], i575[39])
  request.r(i575[40], i575[41], 0, i574, 'endValueTransform')
  i574.optionalBool0 = !!i575[42]
  i574.optionalBool1 = !!i575[43]
  i574.optionalFloat0 = i575[44]
  i574.optionalInt0 = i575[45]
  i574.optionalRotationMode = i575[46]
  i574.optionalScrambleMode = i575[47]
  i574.optionalShakeRandomnessMode = i575[48]
  i574.optionalString = i575[49]
  i574.updateType = i575[50]
  i574.isSpeedBased = !!i575[51]
  i574.hasOnStart = !!i575[52]
  i574.hasOnPlay = !!i575[53]
  i574.hasOnUpdate = !!i575[54]
  i574.hasOnStepComplete = !!i575[55]
  i574.hasOnComplete = !!i575[56]
  i574.hasOnTweenCreated = !!i575[57]
  i574.hasOnRewind = !!i575[58]
  i574.onStart = request.d('UnityEngine.Events.UnityEvent', i575[59], i574.onStart)
  i574.onPlay = request.d('UnityEngine.Events.UnityEvent', i575[60], i574.onPlay)
  i574.onUpdate = request.d('UnityEngine.Events.UnityEvent', i575[61], i574.onUpdate)
  i574.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i575[62], i574.onStepComplete)
  i574.onComplete = request.d('UnityEngine.Events.UnityEvent', i575[63], i574.onComplete)
  i574.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i575[64], i574.onTweenCreated)
  i574.onRewind = request.d('UnityEngine.Events.UnityEvent', i575[65], i574.onRewind)
  return i574
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i576 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i577 = data
  i576.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i577[0], i576.m_PersistentCalls)
  return i576
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i578 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i579 = data
  request.r(i579[0], i579[1], 0, i578, 'clip')
  request.r(i579[2], i579[3], 0, i578, 'outputAudioMixerGroup')
  i578.playOnAwake = !!i579[4]
  i578.loop = !!i579[5]
  i578.time = i579[6]
  i578.volume = i579[7]
  i578.pitch = i579[8]
  i578.enabled = !!i579[9]
  return i578
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i580 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i581 = data
  request.r(i581[0], i581[1], 0, i580, 'm_ObjectArgument')
  i580.m_ObjectArgumentAssemblyTypeName = i581[2]
  i580.m_IntArgument = i581[3]
  i580.m_FloatArgument = i581[4]
  i580.m_StringArgument = i581[5]
  i580.m_BoolArgument = !!i581[6]
  return i580
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i582 = root || request.c( 'LayoutController' )
  var i583 = data
  request.r(i583[0], i583[1], 0, i582, 'CTA')
  i582.hide = !!i583[2]
  return i582
}

Deserializers["AudioController"] = function (request, data, root) {
  var i584 = root || request.c( 'AudioController' )
  var i585 = data
  request.r(i585[0], i585[1], 0, i584, 'BGM')
  request.r(i585[2], i585[3], 0, i584, 'musicSource')
  request.r(i585[4], i585[5], 0, i584, 'SFXPool')
  return i584
}

Deserializers["LunaController"] = function (request, data, root) {
  var i586 = root || request.c( 'LunaController' )
  var i587 = data
  i586.TimePlay = i587[0]
  i586.CountPlay = i587[1]
  i586.DragCountTime = i587[2]
  i586.AppLovin = !!i587[3]
  i586.IdleHintDelay = i587[4]
  i586.LevelTextValue = i587[5]
  i586.TitleTextValue = i587[6]
  i586.BGColor = new pc.Color(i587[7], i587[8], i587[9], i587[10])
  i586.GameBGColor = new pc.Color(i587[11], i587[12], i587[13], i587[14])
  i586.LevelTextColor = new pc.Color(i587[15], i587[16], i587[17], i587[18])
  i586.TitleTextColor = new pc.Color(i587[19], i587[20], i587[21], i587[22])
  i586.SubBGColor = new pc.Color(i587[23], i587[24], i587[25], i587[26])
  request.r(i587[27], i587[28], 0, i586, 'time')
  request.r(i587[29], i587[30], 0, i586, 'BGImage')
  request.r(i587[31], i587[32], 0, i586, 'GameBGImage')
  request.r(i587[33], i587[34], 0, i586, 'levelText')
  request.r(i587[35], i587[36], 0, i586, 'titleText')
  request.r(i587[37], i587[38], 0, i586, 'subBG')
  request.r(i587[39], i587[40], 0, i586, 'endCard')
  var i589 = i587[41]
  var i588 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i589.length; i += 2) {
  request.r(i589[i + 0], i589[i + 1], 1, i588, '')
  }
  i586.CTA = i588
  i586.count = i587[42]
  return i586
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i593 = data
  i592.ambientIntensity = i593[0]
  i592.reflectionIntensity = i593[1]
  i592.ambientMode = i593[2]
  i592.ambientLight = new pc.Color(i593[3], i593[4], i593[5], i593[6])
  i592.ambientSkyColor = new pc.Color(i593[7], i593[8], i593[9], i593[10])
  i592.ambientGroundColor = new pc.Color(i593[11], i593[12], i593[13], i593[14])
  i592.ambientEquatorColor = new pc.Color(i593[15], i593[16], i593[17], i593[18])
  i592.fogColor = new pc.Color(i593[19], i593[20], i593[21], i593[22])
  i592.fogEndDistance = i593[23]
  i592.fogStartDistance = i593[24]
  i592.fogDensity = i593[25]
  i592.fog = !!i593[26]
  request.r(i593[27], i593[28], 0, i592, 'skybox')
  i592.fogMode = i593[29]
  var i595 = i593[30]
  var i594 = []
  for(var i = 0; i < i595.length; i += 1) {
    i594.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i595[i + 0]) );
  }
  i592.lightmaps = i594
  i592.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i593[31], i592.lightProbes)
  i592.lightmapsMode = i593[32]
  i592.mixedBakeMode = i593[33]
  i592.environmentLightingMode = i593[34]
  i592.ambientProbe = new pc.SphericalHarmonicsL2(i593[35])
  request.r(i593[36], i593[37], 0, i592, 'customReflection')
  request.r(i593[38], i593[39], 0, i592, 'defaultReflection')
  i592.defaultReflectionMode = i593[40]
  i592.defaultReflectionResolution = i593[41]
  i592.sunLightObjectId = i593[42]
  i592.pixelLightCount = i593[43]
  i592.defaultReflectionHDR = !!i593[44]
  i592.hasLightDataAsset = !!i593[45]
  i592.hasManualGenerate = !!i593[46]
  return i592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i598 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i599 = data
  request.r(i599[0], i599[1], 0, i598, 'lightmapColor')
  request.r(i599[2], i599[3], 0, i598, 'lightmapDirection')
  request.r(i599[4], i599[5], 0, i598, 'shadowMask')
  return i598
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i600 = root || new UnityEngine.LightProbes()
  var i601 = data
  return i600
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i608 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i609 = data
  var i611 = i609[0]
  var i610 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i611.length; i += 1) {
    i610.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i611[i + 0]));
  }
  i608.ShaderCompilationErrors = i610
  i608.name = i609[1]
  i608.guid = i609[2]
  var i613 = i609[3]
  var i612 = []
  for(var i = 0; i < i613.length; i += 1) {
    i612.push( i613[i + 0] );
  }
  i608.shaderDefinedKeywords = i612
  var i615 = i609[4]
  var i614 = []
  for(var i = 0; i < i615.length; i += 1) {
    i614.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i615[i + 0]) );
  }
  i608.passes = i614
  var i617 = i609[5]
  var i616 = []
  for(var i = 0; i < i617.length; i += 1) {
    i616.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i617[i + 0]) );
  }
  i608.usePasses = i616
  var i619 = i609[6]
  var i618 = []
  for(var i = 0; i < i619.length; i += 1) {
    i618.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i619[i + 0]) );
  }
  i608.defaultParameterValues = i618
  request.r(i609[7], i609[8], 0, i608, 'unityFallbackShader')
  i608.readDepth = !!i609[9]
  i608.hasDepthOnlyPass = !!i609[10]
  i608.isCreatedByShaderGraph = !!i609[11]
  i608.disableBatching = !!i609[12]
  i608.compiled = !!i609[13]
  return i608
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i622 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i623 = data
  i622.shaderName = i623[0]
  i622.errorMessage = i623[1]
  return i622
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i626 = root || new pc.UnityShaderPass()
  var i627 = data
  i626.id = i627[0]
  i626.subShaderIndex = i627[1]
  i626.name = i627[2]
  i626.passType = i627[3]
  i626.grabPassTextureName = i627[4]
  i626.usePass = !!i627[5]
  i626.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i627[6], i626.zTest)
  i626.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i627[7], i626.zWrite)
  i626.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i627[8], i626.culling)
  i626.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i627[9], i626.blending)
  i626.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i627[10], i626.alphaBlending)
  i626.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i627[11], i626.colorWriteMask)
  i626.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i627[12], i626.offsetUnits)
  i626.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i627[13], i626.offsetFactor)
  i626.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i627[14], i626.stencilRef)
  i626.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i627[15], i626.stencilReadMask)
  i626.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i627[16], i626.stencilWriteMask)
  i626.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i627[17], i626.stencilOp)
  i626.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i627[18], i626.stencilOpFront)
  i626.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i627[19], i626.stencilOpBack)
  var i629 = i627[20]
  var i628 = []
  for(var i = 0; i < i629.length; i += 1) {
    i628.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i629[i + 0]) );
  }
  i626.tags = i628
  var i631 = i627[21]
  var i630 = []
  for(var i = 0; i < i631.length; i += 1) {
    i630.push( i631[i + 0] );
  }
  i626.passDefinedKeywords = i630
  var i633 = i627[22]
  var i632 = []
  for(var i = 0; i < i633.length; i += 1) {
    i632.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i633[i + 0]) );
  }
  i626.passDefinedKeywordGroups = i632
  var i635 = i627[23]
  var i634 = []
  for(var i = 0; i < i635.length; i += 1) {
    i634.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i635[i + 0]) );
  }
  i626.variants = i634
  var i637 = i627[24]
  var i636 = []
  for(var i = 0; i < i637.length; i += 1) {
    i636.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i637[i + 0]) );
  }
  i626.excludedVariants = i636
  i626.hasDepthReader = !!i627[25]
  return i626
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i638 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i639 = data
  i638.val = i639[0]
  i638.name = i639[1]
  return i638
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i640 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i641 = data
  i640.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i641[0], i640.src)
  i640.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i641[1], i640.dst)
  i640.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i641[2], i640.op)
  return i640
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i642 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i643 = data
  i642.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i643[0], i642.pass)
  i642.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i643[1], i642.fail)
  i642.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i643[2], i642.zFail)
  i642.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i643[3], i642.comp)
  return i642
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i646 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i647 = data
  i646.name = i647[0]
  i646.value = i647[1]
  return i646
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i650 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i651 = data
  var i653 = i651[0]
  var i652 = []
  for(var i = 0; i < i653.length; i += 1) {
    i652.push( i653[i + 0] );
  }
  i650.keywords = i652
  i650.hasDiscard = !!i651[1]
  return i650
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i656 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i657 = data
  i656.passId = i657[0]
  i656.subShaderIndex = i657[1]
  var i659 = i657[2]
  var i658 = []
  for(var i = 0; i < i659.length; i += 1) {
    i658.push( i659[i + 0] );
  }
  i656.keywords = i658
  i656.vertexProgram = i657[3]
  i656.fragmentProgram = i657[4]
  i656.exportedForWebGl2 = !!i657[5]
  i656.readDepth = !!i657[6]
  return i656
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i662 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i663 = data
  request.r(i663[0], i663[1], 0, i662, 'shader')
  i662.pass = i663[2]
  return i662
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i666 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i667 = data
  i666.name = i667[0]
  i666.type = i667[1]
  i666.value = new pc.Vec4( i667[2], i667[3], i667[4], i667[5] )
  i666.textureValue = i667[6]
  i666.shaderPropertyFlag = i667[7]
  return i666
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i668 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i669 = data
  i668.name = i669[0]
  request.r(i669[1], i669[2], 0, i668, 'texture')
  i668.aabb = i669[3]
  i668.vertices = i669[4]
  i668.triangles = i669[5]
  i668.textureRect = UnityEngine.Rect.MinMaxRect(i669[6], i669[7], i669[8], i669[9])
  i668.packedRect = UnityEngine.Rect.MinMaxRect(i669[10], i669[11], i669[12], i669[13])
  i668.border = new pc.Vec4( i669[14], i669[15], i669[16], i669[17] )
  i668.transparency = i669[18]
  i668.bounds = i669[19]
  i668.pixelsPerUnit = i669[20]
  i668.textureWidth = i669[21]
  i668.textureHeight = i669[22]
  i668.nativeSize = new pc.Vec2( i669[23], i669[24] )
  i668.pivot = new pc.Vec2( i669[25], i669[26] )
  i668.textureRectOffset = new pc.Vec2( i669[27], i669[28] )
  return i668
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i670 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i671 = data
  i670.name = i671[0]
  return i670
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i672 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i673 = data
  i672.name = i673[0]
  i672.ascent = i673[1]
  i672.originalLineHeight = i673[2]
  i672.fontSize = i673[3]
  var i675 = i673[4]
  var i674 = []
  for(var i = 0; i < i675.length; i += 1) {
    i674.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i675[i + 0]) );
  }
  i672.characterInfo = i674
  request.r(i673[5], i673[6], 0, i672, 'texture')
  i672.originalFontSize = i673[7]
  return i672
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i678 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i679 = data
  i678.index = i679[0]
  i678.advance = i679[1]
  i678.bearing = i679[2]
  i678.glyphWidth = i679[3]
  i678.glyphHeight = i679[4]
  i678.minX = i679[5]
  i678.maxX = i679[6]
  i678.minY = i679[7]
  i678.maxY = i679[8]
  i678.uvBottomLeftX = i679[9]
  i678.uvBottomLeftY = i679[10]
  i678.uvBottomRightX = i679[11]
  i678.uvBottomRightY = i679[12]
  i678.uvTopLeftX = i679[13]
  i678.uvTopLeftY = i679[14]
  i678.uvTopRightX = i679[15]
  i678.uvTopRightY = i679[16]
  return i678
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i680 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i681 = data
  i680.name = i681[0]
  i680.bytes64 = i681[1]
  i680.data = i681[2]
  return i680
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i682 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i683 = data
  var i685 = i683[0]
  var i684 = []
  for(var i = 0; i < i685.length; i += 2) {
  request.r(i685[i + 0], i685[i + 1], 2, i684, '')
  }
  i682.atlasAssets = i684
  i682.scale = i683[1]
  request.r(i683[2], i683[3], 0, i682, 'skeletonJSON')
  i682.isUpgradingBlendModeMaterials = !!i683[4]
  i682.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i683[5], i682.blendModeMaterials)
  var i687 = i683[6]
  var i686 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i687.length; i += 2) {
  request.r(i687[i + 0], i687[i + 1], 1, i686, '')
  }
  i682.skeletonDataModifiers = i686
  var i689 = i683[7]
  var i688 = []
  for(var i = 0; i < i689.length; i += 1) {
    i688.push( i689[i + 0] );
  }
  i682.fromAnimation = i688
  var i691 = i683[8]
  var i690 = []
  for(var i = 0; i < i691.length; i += 1) {
    i690.push( i691[i + 0] );
  }
  i682.toAnimation = i690
  i682.duration = i683[9]
  i682.defaultMix = i683[10]
  request.r(i683[11], i683[12], 0, i682, 'controller')
  return i682
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i694 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i695 = data
  i694.applyAdditiveMaterial = !!i695[0]
  var i697 = i695[1]
  var i696 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i697.length; i += 1) {
    i696.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i697[i + 0]));
  }
  i694.additiveMaterials = i696
  var i699 = i695[2]
  var i698 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i699.length; i += 1) {
    i698.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i699[i + 0]));
  }
  i694.multiplyMaterials = i698
  var i701 = i695[3]
  var i700 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i701.length; i += 1) {
    i700.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i701[i + 0]));
  }
  i694.screenMaterials = i700
  i694.requiresBlendModeMaterials = !!i695[4]
  return i694
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i704 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i705 = data
  i704.pageName = i705[0]
  request.r(i705[1], i705[2], 0, i704, 'material')
  return i704
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i708 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i709 = data
  request.r(i709[0], i709[1], 0, i708, 'atlasFile')
  var i711 = i709[2]
  var i710 = []
  for(var i = 0; i < i711.length; i += 2) {
  request.r(i711[i + 0], i711[i + 1], 2, i710, '')
  }
  i708.materials = i710
  i708.textureLoadingMode = i709[3]
  request.r(i709[4], i709[5], 0, i708, 'onDemandTextureLoader')
  return i708
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i714 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i715 = data
  i714.useSafeMode = !!i715[0]
  i714.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i715[1], i714.safeModeOptions)
  i714.timeScale = i715[2]
  i714.unscaledTimeScale = i715[3]
  i714.useSmoothDeltaTime = !!i715[4]
  i714.maxSmoothUnscaledTime = i715[5]
  i714.rewindCallbackMode = i715[6]
  i714.showUnityEditorReport = !!i715[7]
  i714.logBehaviour = i715[8]
  i714.drawGizmos = !!i715[9]
  i714.defaultRecyclable = !!i715[10]
  i714.defaultAutoPlay = i715[11]
  i714.defaultUpdateType = i715[12]
  i714.defaultTimeScaleIndependent = !!i715[13]
  i714.defaultEaseType = i715[14]
  i714.defaultEaseOvershootOrAmplitude = i715[15]
  i714.defaultEasePeriod = i715[16]
  i714.defaultAutoKill = !!i715[17]
  i714.defaultLoopType = i715[18]
  i714.debugMode = !!i715[19]
  i714.debugStoreTargetId = !!i715[20]
  i714.showPreviewPanel = !!i715[21]
  i714.storeSettingsLocation = i715[22]
  i714.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i715[23], i714.modules)
  i714.createASMDEF = !!i715[24]
  i714.showPlayingTweens = !!i715[25]
  i714.showPausedTweens = !!i715[26]
  return i714
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i716 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i717 = data
  i716.logBehaviour = i717[0]
  i716.nestedTweenFailureBehaviour = i717[1]
  return i716
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i718 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i719 = data
  i718.showPanel = !!i719[0]
  i718.audioEnabled = !!i719[1]
  i718.physicsEnabled = !!i719[2]
  i718.physics2DEnabled = !!i719[3]
  i718.spriteEnabled = !!i719[4]
  i718.uiEnabled = !!i719[5]
  i718.textMeshProEnabled = !!i719[6]
  i718.tk2DEnabled = !!i719[7]
  i718.deAudioEnabled = !!i719[8]
  i718.deUnityExtendedEnabled = !!i719[9]
  i718.epoOutlineEnabled = !!i719[10]
  return i718
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i720 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i721 = data
  var i723 = i721[0]
  var i722 = []
  for(var i = 0; i < i723.length; i += 1) {
    i722.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i723[i + 0]) );
  }
  i720.files = i722
  i720.componentToPrefabIds = i721[1]
  return i720
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i726 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i727 = data
  i726.path = i727[0]
  request.r(i727[1], i727[2], 0, i726, 'unityObject')
  return i726
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i728 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i729 = data
  var i731 = i729[0]
  var i730 = []
  for(var i = 0; i < i731.length; i += 1) {
    i730.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i731[i + 0]) );
  }
  i728.scriptsExecutionOrder = i730
  var i733 = i729[1]
  var i732 = []
  for(var i = 0; i < i733.length; i += 1) {
    i732.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i733[i + 0]) );
  }
  i728.sortingLayers = i732
  var i735 = i729[2]
  var i734 = []
  for(var i = 0; i < i735.length; i += 1) {
    i734.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i735[i + 0]) );
  }
  i728.cullingLayers = i734
  i728.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i729[3], i728.timeSettings)
  i728.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i729[4], i728.physicsSettings)
  i728.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i729[5], i728.physics2DSettings)
  i728.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i729[6], i728.qualitySettings)
  i728.enableRealtimeShadows = !!i729[7]
  i728.enableAutoInstancing = !!i729[8]
  i728.enableStaticBatching = !!i729[9]
  i728.enableDynamicBatching = !!i729[10]
  i728.usePreservativeDynamicBatching = !!i729[11]
  i728.lightmapEncodingQuality = i729[12]
  i728.desiredColorSpace = i729[13]
  var i737 = i729[14]
  var i736 = []
  for(var i = 0; i < i737.length; i += 1) {
    i736.push( i737[i + 0] );
  }
  i728.allTags = i736
  return i728
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i740 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i741 = data
  i740.name = i741[0]
  i740.value = i741[1]
  return i740
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i744 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i745 = data
  i744.id = i745[0]
  i744.name = i745[1]
  i744.value = i745[2]
  return i744
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i748 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i749 = data
  i748.id = i749[0]
  i748.name = i749[1]
  return i748
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i750 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i751 = data
  i750.fixedDeltaTime = i751[0]
  i750.maximumDeltaTime = i751[1]
  i750.timeScale = i751[2]
  i750.maximumParticleTimestep = i751[3]
  return i750
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i752 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i753 = data
  i752.gravity = new pc.Vec3( i753[0], i753[1], i753[2] )
  i752.defaultSolverIterations = i753[3]
  i752.bounceThreshold = i753[4]
  i752.autoSyncTransforms = !!i753[5]
  i752.autoSimulation = !!i753[6]
  var i755 = i753[7]
  var i754 = []
  for(var i = 0; i < i755.length; i += 1) {
    i754.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i755[i + 0]) );
  }
  i752.collisionMatrix = i754
  return i752
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i758 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i759 = data
  i758.enabled = !!i759[0]
  i758.layerId = i759[1]
  i758.otherLayerId = i759[2]
  return i758
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i760 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i761 = data
  request.r(i761[0], i761[1], 0, i760, 'material')
  i760.gravity = new pc.Vec2( i761[2], i761[3] )
  i760.positionIterations = i761[4]
  i760.velocityIterations = i761[5]
  i760.velocityThreshold = i761[6]
  i760.maxLinearCorrection = i761[7]
  i760.maxAngularCorrection = i761[8]
  i760.maxTranslationSpeed = i761[9]
  i760.maxRotationSpeed = i761[10]
  i760.baumgarteScale = i761[11]
  i760.baumgarteTOIScale = i761[12]
  i760.timeToSleep = i761[13]
  i760.linearSleepTolerance = i761[14]
  i760.angularSleepTolerance = i761[15]
  i760.defaultContactOffset = i761[16]
  i760.autoSimulation = !!i761[17]
  i760.queriesHitTriggers = !!i761[18]
  i760.queriesStartInColliders = !!i761[19]
  i760.callbacksOnDisable = !!i761[20]
  i760.reuseCollisionCallbacks = !!i761[21]
  i760.autoSyncTransforms = !!i761[22]
  var i763 = i761[23]
  var i762 = []
  for(var i = 0; i < i763.length; i += 1) {
    i762.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i763[i + 0]) );
  }
  i760.collisionMatrix = i762
  return i760
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i766 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i767 = data
  i766.enabled = !!i767[0]
  i766.layerId = i767[1]
  i766.otherLayerId = i767[2]
  return i766
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i768 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i769 = data
  var i771 = i769[0]
  var i770 = []
  for(var i = 0; i < i771.length; i += 1) {
    i770.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i771[i + 0]) );
  }
  i768.qualityLevels = i770
  var i773 = i769[1]
  var i772 = []
  for(var i = 0; i < i773.length; i += 1) {
    i772.push( i773[i + 0] );
  }
  i768.names = i772
  i768.shadows = i769[2]
  i768.anisotropicFiltering = i769[3]
  i768.antiAliasing = i769[4]
  i768.lodBias = i769[5]
  i768.shadowCascades = i769[6]
  i768.shadowDistance = i769[7]
  i768.shadowmaskMode = i769[8]
  i768.shadowProjection = i769[9]
  i768.shadowResolution = i769[10]
  i768.softParticles = !!i769[11]
  i768.softVegetation = !!i769[12]
  i768.activeColorSpace = i769[13]
  i768.desiredColorSpace = i769[14]
  i768.masterTextureLimit = i769[15]
  i768.maxQueuedFrames = i769[16]
  i768.particleRaycastBudget = i769[17]
  i768.pixelLightCount = i769[18]
  i768.realtimeReflectionProbes = !!i769[19]
  i768.shadowCascade2Split = i769[20]
  i768.shadowCascade4Split = new pc.Vec3( i769[21], i769[22], i769[23] )
  i768.streamingMipmapsActive = !!i769[24]
  i768.vSyncCount = i769[25]
  i768.asyncUploadBufferSize = i769[26]
  i768.asyncUploadTimeSlice = i769[27]
  i768.billboardsFaceCameraPosition = !!i769[28]
  i768.shadowNearPlaneOffset = i769[29]
  i768.streamingMipmapsMemoryBudget = i769[30]
  i768.maximumLODLevel = i769[31]
  i768.streamingMipmapsAddAllCameras = !!i769[32]
  i768.streamingMipmapsMaxLevelReduction = i769[33]
  i768.streamingMipmapsRenderersPerFrame = i769[34]
  i768.resolutionScalingFixedDPIFactor = i769[35]
  i768.streamingMipmapsMaxFileIORequests = i769[36]
  i768.currentQualityLevel = i769[37]
  return i768
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"35":[36],"37":[36],"38":[36],"39":[36],"40":[36],"41":[36],"42":[43],"44":[2],"45":[46],"47":[46],"48":[46],"49":[46],"50":[46],"51":[46],"52":[53],"54":[53],"55":[53],"56":[53],"57":[53],"58":[53],"59":[53],"60":[53],"61":[53],"62":[53],"63":[53],"64":[53],"65":[53],"66":[2],"67":[68],"69":[70],"71":[70],"8":[7],"72":[21],"73":[74],"75":[7],"76":[11,7],"77":[68],"21":[11,7],"78":[79,68],"80":[68],"81":[68,82],"83":[46],"84":[53],"85":[74],"86":[87],"88":[89],"90":[2],"91":[92],"93":[7],"94":[68,7],"95":[7,11],"96":[7],"97":[11,7],"98":[68],"99":[11,7],"100":[7],"101":[102],"103":[102],"104":[102],"105":[7],"106":[7],"10":[8],"12":[11,7],"107":[7],"9":[8],"108":[7],"109":[7],"110":[7],"111":[7],"112":[7],"113":[7],"114":[7],"17":[7],"115":[7],"116":[11,7],"117":[7],"118":[7],"119":[7],"16":[7],"13":[11,7],"120":[7],"121":[5],"122":[5],"6":[5],"123":[5],"124":[2],"125":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","UnityEngine.MonoBehaviour","DriveGameController","UnityEngine.GameObject","Spine.Unity.SkeletonGraphic","UnityEngine.AudioClip","UnityEngine.UI.Button","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","DG.Tweening.DOTweenAnimation","UnityEngine.AudioSource","LayoutController","AudioController","UnityEngine.Transform","LunaController","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonSubmeshGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonRenderer","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "08/04/2026 10:21:04";

Deserializers.lunaDaysRunning = "147.9";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_HuyNQ_TPBT_V05_NgocNDL";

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

Deserializers.runtimeAnalysisExcludedMethodsCount = "4835";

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

Deserializers.buildID = "734f9799-b508-4bd8-9081-63101cf594a4";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

