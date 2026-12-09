var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i360 = root || request.c( 'UnityEngine.JointSpring' )
  var i361 = data
  i360.spring = i361[0]
  i360.damper = i361[1]
  i360.targetPosition = i361[2]
  return i360
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i362 = root || request.c( 'UnityEngine.JointMotor' )
  var i363 = data
  i362.m_TargetVelocity = i363[0]
  i362.m_Force = i363[1]
  i362.m_FreeSpin = i363[2]
  return i362
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i364 = root || request.c( 'UnityEngine.JointLimits' )
  var i365 = data
  i364.m_Min = i365[0]
  i364.m_Max = i365[1]
  i364.m_Bounciness = i365[2]
  i364.m_BounceMinVelocity = i365[3]
  i364.m_ContactDistance = i365[4]
  i364.minBounce = i365[5]
  i364.maxBounce = i365[6]
  return i364
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i366 = root || request.c( 'UnityEngine.JointDrive' )
  var i367 = data
  i366.m_PositionSpring = i367[0]
  i366.m_PositionDamper = i367[1]
  i366.m_MaximumForce = i367[2]
  i366.m_UseAcceleration = i367[3]
  return i366
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i368 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i369 = data
  i368.m_Spring = i369[0]
  i368.m_Damper = i369[1]
  return i368
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i370 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i371 = data
  i370.m_Limit = i371[0]
  i370.m_Bounciness = i371[1]
  i370.m_ContactDistance = i371[2]
  return i370
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i372 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i373 = data
  i372.m_ExtremumSlip = i373[0]
  i372.m_ExtremumValue = i373[1]
  i372.m_AsymptoteSlip = i373[2]
  i372.m_AsymptoteValue = i373[3]
  i372.m_Stiffness = i373[4]
  return i372
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i374 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i375 = data
  i374.m_LowerAngle = i375[0]
  i374.m_UpperAngle = i375[1]
  return i374
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i376 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i377 = data
  i376.m_MotorSpeed = i377[0]
  i376.m_MaximumMotorTorque = i377[1]
  return i376
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i378 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i379 = data
  i378.m_DampingRatio = i379[0]
  i378.m_Frequency = i379[1]
  i378.m_Angle = i379[2]
  return i378
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i380 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i381 = data
  i380.m_LowerTranslation = i381[0]
  i380.m_UpperTranslation = i381[1]
  return i380
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i382 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i383 = data
  i382.name = i383[0]
  i382.width = i383[1]
  i382.height = i383[2]
  i382.mipmapCount = i383[3]
  i382.anisoLevel = i383[4]
  i382.filterMode = i383[5]
  i382.hdr = !!i383[6]
  i382.format = i383[7]
  i382.wrapMode = i383[8]
  i382.alphaIsTransparency = !!i383[9]
  i382.alphaSource = i383[10]
  i382.graphicsFormat = i383[11]
  i382.sRGBTexture = !!i383[12]
  i382.desiredColorSpace = i383[13]
  i382.wrapU = i383[14]
  i382.wrapV = i383[15]
  return i382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i384 = root || new pc.UnityMaterial()
  var i385 = data
  i384.name = i385[0]
  request.r(i385[1], i385[2], 0, i384, 'shader')
  i384.renderQueue = i385[3]
  i384.enableInstancing = !!i385[4]
  var i387 = i385[5]
  var i386 = []
  for(var i = 0; i < i387.length; i += 1) {
    i386.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i387[i + 0]) );
  }
  i384.floatParameters = i386
  var i389 = i385[6]
  var i388 = []
  for(var i = 0; i < i389.length; i += 1) {
    i388.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i389[i + 0]) );
  }
  i384.colorParameters = i388
  var i391 = i385[7]
  var i390 = []
  for(var i = 0; i < i391.length; i += 1) {
    i390.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i391[i + 0]) );
  }
  i384.vectorParameters = i390
  var i393 = i385[8]
  var i392 = []
  for(var i = 0; i < i393.length; i += 1) {
    i392.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i393[i + 0]) );
  }
  i384.textureParameters = i392
  var i395 = i385[9]
  var i394 = []
  for(var i = 0; i < i395.length; i += 1) {
    i394.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i395[i + 0]) );
  }
  i384.materialFlags = i394
  return i384
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i398 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i399 = data
  i398.name = i399[0]
  i398.value = i399[1]
  return i398
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i402 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i403 = data
  i402.name = i403[0]
  i402.value = new pc.Color(i403[1], i403[2], i403[3], i403[4])
  return i402
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i406 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i407 = data
  i406.name = i407[0]
  i406.value = new pc.Vec4( i407[1], i407[2], i407[3], i407[4] )
  return i406
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i410 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i411 = data
  i410.name = i411[0]
  request.r(i411[1], i411[2], 0, i410, 'value')
  return i410
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i415 = data
  i414.name = i415[0]
  i414.enabled = !!i415[1]
  return i414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i416 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i417 = data
  i416.name = i417[0]
  i416.index = i417[1]
  i416.startup = !!i417[2]
  return i416
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i418 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i419 = data
  i418.aspect = i419[0]
  i418.orthographic = !!i419[1]
  i418.orthographicSize = i419[2]
  i418.backgroundColor = new pc.Color(i419[3], i419[4], i419[5], i419[6])
  i418.nearClipPlane = i419[7]
  i418.farClipPlane = i419[8]
  i418.fieldOfView = i419[9]
  i418.depth = i419[10]
  i418.clearFlags = i419[11]
  i418.cullingMask = i419[12]
  i418.rect = i419[13]
  request.r(i419[14], i419[15], 0, i418, 'targetTexture')
  i418.usePhysicalProperties = !!i419[16]
  i418.focalLength = i419[17]
  i418.sensorSize = new pc.Vec2( i419[18], i419[19] )
  i418.lensShift = new pc.Vec2( i419[20], i419[21] )
  i418.gateFit = i419[22]
  i418.commandBufferCount = i419[23]
  i418.cameraType = i419[24]
  i418.enabled = !!i419[25]
  return i418
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i420 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i421 = data
  i420.name = i421[0]
  i420.tagId = i421[1]
  i420.enabled = !!i421[2]
  i420.isStatic = !!i421[3]
  i420.layer = i421[4]
  return i420
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i422 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i423 = data
  request.r(i423[0], i423[1], 0, i422, 'm_FirstSelected')
  i422.m_sendNavigationEvents = !!i423[2]
  i422.m_DragThreshold = i423[3]
  return i422
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i424 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i425 = data
  i424.m_HorizontalAxis = i425[0]
  i424.m_VerticalAxis = i425[1]
  i424.m_SubmitButton = i425[2]
  i424.m_CancelButton = i425[3]
  i424.m_InputActionsPerSecond = i425[4]
  i424.m_RepeatDelay = i425[5]
  i424.m_ForceModuleActive = !!i425[6]
  i424.m_SendPointerHoverToParent = !!i425[7]
  return i424
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i426 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i427 = data
  i426.pivot = new pc.Vec2( i427[0], i427[1] )
  i426.anchorMin = new pc.Vec2( i427[2], i427[3] )
  i426.anchorMax = new pc.Vec2( i427[4], i427[5] )
  i426.sizeDelta = new pc.Vec2( i427[6], i427[7] )
  i426.anchoredPosition3D = new pc.Vec3( i427[8], i427[9], i427[10] )
  i426.rotation = new pc.Quat(i427[11], i427[12], i427[13], i427[14])
  i426.scale = new pc.Vec3( i427[15], i427[16], i427[17] )
  return i426
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i428 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i429 = data
  i428.planeDistance = i429[0]
  i428.referencePixelsPerUnit = i429[1]
  i428.isFallbackOverlay = !!i429[2]
  i428.renderMode = i429[3]
  i428.renderOrder = i429[4]
  i428.sortingLayerName = i429[5]
  i428.sortingOrder = i429[6]
  i428.scaleFactor = i429[7]
  request.r(i429[8], i429[9], 0, i428, 'worldCamera')
  i428.overrideSorting = !!i429[10]
  i428.pixelPerfect = !!i429[11]
  i428.targetDisplay = i429[12]
  i428.overridePixelPerfect = !!i429[13]
  i428.enabled = !!i429[14]
  return i428
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i430 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i431 = data
  i430.m_UiScaleMode = i431[0]
  i430.m_ReferencePixelsPerUnit = i431[1]
  i430.m_ScaleFactor = i431[2]
  i430.m_ReferenceResolution = new pc.Vec2( i431[3], i431[4] )
  i430.m_ScreenMatchMode = i431[5]
  i430.m_MatchWidthOrHeight = i431[6]
  i430.m_PhysicalUnit = i431[7]
  i430.m_FallbackScreenDPI = i431[8]
  i430.m_DefaultSpriteDPI = i431[9]
  i430.m_DynamicPixelsPerUnit = i431[10]
  i430.m_PresetInfoIsWorld = !!i431[11]
  return i430
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i432 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i433 = data
  i432.m_IgnoreReversedGraphics = !!i433[0]
  i432.m_BlockingObjects = i433[1]
  i432.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i433[2] )
  return i432
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i435 = data
  i434.cullTransparentMesh = !!i435[0]
  return i434
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i436 = root || request.c( 'UnityEngine.UI.Image' )
  var i437 = data
  request.r(i437[0], i437[1], 0, i436, 'm_Sprite')
  i436.m_Type = i437[2]
  i436.m_PreserveAspect = !!i437[3]
  i436.m_FillCenter = !!i437[4]
  i436.m_FillMethod = i437[5]
  i436.m_FillAmount = i437[6]
  i436.m_FillClockwise = !!i437[7]
  i436.m_FillOrigin = i437[8]
  i436.m_UseSpriteMesh = !!i437[9]
  i436.m_PixelsPerUnitMultiplier = i437[10]
  request.r(i437[11], i437[12], 0, i436, 'm_Material')
  i436.m_Maskable = !!i437[13]
  i436.m_Color = new pc.Color(i437[14], i437[15], i437[16], i437[17])
  i436.m_RaycastTarget = !!i437[18]
  i436.m_RaycastPadding = new pc.Vec4( i437[19], i437[20], i437[21], i437[22] )
  return i436
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i438 = root || request.c( 'UnityEngine.UI.Text' )
  var i439 = data
  i438.m_FontData = request.d('UnityEngine.UI.FontData', i439[0], i438.m_FontData)
  i438.m_Text = i439[1]
  request.r(i439[2], i439[3], 0, i438, 'm_Material')
  i438.m_Maskable = !!i439[4]
  i438.m_Color = new pc.Color(i439[5], i439[6], i439[7], i439[8])
  i438.m_RaycastTarget = !!i439[9]
  i438.m_RaycastPadding = new pc.Vec4( i439[10], i439[11], i439[12], i439[13] )
  return i438
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i440 = root || request.c( 'UnityEngine.UI.FontData' )
  var i441 = data
  request.r(i441[0], i441[1], 0, i440, 'm_Font')
  i440.m_FontSize = i441[2]
  i440.m_FontStyle = i441[3]
  i440.m_BestFit = !!i441[4]
  i440.m_MinSize = i441[5]
  i440.m_MaxSize = i441[6]
  i440.m_Alignment = i441[7]
  i440.m_AlignByGeometry = !!i441[8]
  i440.m_RichText = !!i441[9]
  i440.m_HorizontalOverflow = i441[10]
  i440.m_VerticalOverflow = i441[11]
  i440.m_LineSpacing = i441[12]
  return i440
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i442 = root || request.c( 'UnityEngine.UI.Slider' )
  var i443 = data
  request.r(i443[0], i443[1], 0, i442, 'm_FillRect')
  request.r(i443[2], i443[3], 0, i442, 'm_HandleRect')
  i442.m_Direction = i443[4]
  i442.m_MinValue = i443[5]
  i442.m_MaxValue = i443[6]
  i442.m_WholeNumbers = !!i443[7]
  i442.m_Value = i443[8]
  i442.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i443[9], i442.m_OnValueChanged)
  i442.m_Navigation = request.d('UnityEngine.UI.Navigation', i443[10], i442.m_Navigation)
  i442.m_Transition = i443[11]
  i442.m_Colors = request.d('UnityEngine.UI.ColorBlock', i443[12], i442.m_Colors)
  i442.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i443[13], i442.m_SpriteState)
  i442.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i443[14], i442.m_AnimationTriggers)
  i442.m_Interactable = !!i443[15]
  request.r(i443[16], i443[17], 0, i442, 'm_TargetGraphic')
  return i442
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i444 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i445 = data
  i444.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i445[0], i444.m_PersistentCalls)
  return i444
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i446 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i447 = data
  var i449 = i447[0]
  var i448 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i449.length; i += 1) {
    i448.add(request.d('UnityEngine.Events.PersistentCall', i449[i + 0]));
  }
  i446.m_Calls = i448
  return i446
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i452 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i453 = data
  request.r(i453[0], i453[1], 0, i452, 'm_Target')
  i452.m_TargetAssemblyTypeName = i453[2]
  i452.m_MethodName = i453[3]
  i452.m_Mode = i453[4]
  i452.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i453[5], i452.m_Arguments)
  i452.m_CallState = i453[6]
  return i452
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i454 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i455 = data
  i454.m_Mode = i455[0]
  i454.m_WrapAround = !!i455[1]
  request.r(i455[2], i455[3], 0, i454, 'm_SelectOnUp')
  request.r(i455[4], i455[5], 0, i454, 'm_SelectOnDown')
  request.r(i455[6], i455[7], 0, i454, 'm_SelectOnLeft')
  request.r(i455[8], i455[9], 0, i454, 'm_SelectOnRight')
  return i454
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i456 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i457 = data
  i456.m_NormalColor = new pc.Color(i457[0], i457[1], i457[2], i457[3])
  i456.m_HighlightedColor = new pc.Color(i457[4], i457[5], i457[6], i457[7])
  i456.m_PressedColor = new pc.Color(i457[8], i457[9], i457[10], i457[11])
  i456.m_SelectedColor = new pc.Color(i457[12], i457[13], i457[14], i457[15])
  i456.m_DisabledColor = new pc.Color(i457[16], i457[17], i457[18], i457[19])
  i456.m_ColorMultiplier = i457[20]
  i456.m_FadeDuration = i457[21]
  return i456
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i458 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i459 = data
  request.r(i459[0], i459[1], 0, i458, 'm_HighlightedSprite')
  request.r(i459[2], i459[3], 0, i458, 'm_PressedSprite')
  request.r(i459[4], i459[5], 0, i458, 'm_SelectedSprite')
  request.r(i459[6], i459[7], 0, i458, 'm_DisabledSprite')
  return i458
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i460 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i461 = data
  i460.m_NormalTrigger = i461[0]
  i460.m_HighlightedTrigger = i461[1]
  i460.m_PressedTrigger = i461[2]
  i460.m_SelectedTrigger = i461[3]
  i460.m_DisabledTrigger = i461[4]
  return i460
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i462 = root || request.c( 'UnityEngine.UI.Mask' )
  var i463 = data
  i462.m_ShowMaskGraphic = !!i463[0]
  return i462
}

Deserializers["FocusGameController"] = function (request, data, root) {
  var i464 = root || request.c( 'FocusGameController' )
  var i465 = data
  request.r(i465[0], i465[1], 0, i464, 'LevelRoot')
  request.r(i465[2], i465[3], 0, i464, 'DragLayer')
  var i467 = i465[4]
  var i466 = new (System.Collections.Generic.List$1(Bridge.ns('FocusStep')))
  for(var i = 0; i < i467.length; i += 1) {
    i466.add(request.d('FocusStep', i467[i + 0]));
  }
  i464.Steps = i466
  i464.ReactLockTime = i465[5]
  i464.ReturnTime = i465[6]
  request.r(i465[7], i465[8], 0, i464, 'CurrentStepText')
  request.r(i465[9], i465[10], 0, i464, 'MaxStepText')
  request.r(i465[11], i465[12], 0, i464, 'Slider')
  i464.FillSliderByProgress = !!i465[13]
  request.r(i465[14], i465[15], 0, i464, 'WinFrame')
  request.r(i465[16], i465[17], 0, i464, 'FailFrame')
  i464.WinDelay = i465[18]
  i464.FailDelay = i465[19]
  request.r(i465[20], i465[21], 0, i464, 'HintButton')
  request.r(i465[22], i465[23], 0, i464, 'HintCountText')
  i464.HintCount = i465[24]
  request.r(i465[25], i465[26], 0, i464, 'Hand')
  i464.TutorialStepIndex = i465[27]
  request.r(i465[28], i465[29], 0, i464, 'DefaultPickupSfx')
  i464.ComicBlockTime = i465[30]
  i464.ComicChatDelays = i465[31]
  i464.ComicBgFade = i465[32]
  i464.ComicChatPop = i465[33]
  i464.ComicEndDelay = i465[34]
  return i464
}

Deserializers["FocusStep"] = function (request, data, root) {
  var i470 = root || request.c( 'FocusStep' )
  var i471 = data
  i470.Name = i471[0]
  i470.IsTap = !!i471[1]
  request.r(i471[2], i471[3], 0, i470, 'Drag')
  request.r(i471[4], i471[5], 0, i470, 'Target')
  request.r(i471[6], i471[7], 0, i470, 'DragImage')
  request.r(i471[8], i471[9], 0, i470, 'PickupSkeleton')
  i470.PickupSkin = i471[10]
  i470.ReturnSkin = i471[11]
  var i473 = i471[12]
  var i472 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i473.length; i += 2) {
  request.r(i473[i + 0], i473[i + 1], 1, i472, '')
  }
  i470.EnableOnDone = i472
  var i475 = i471[13]
  var i474 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i475.length; i += 2) {
  request.r(i475[i + 0], i475[i + 1], 1, i474, '')
  }
  i470.DisableOnDone = i474
  var i477 = i471[14]
  var i476 = new (System.Collections.Generic.List$1(Bridge.ns('FocusSkin')))
  for(var i = 0; i < i477.length; i += 1) {
    i476.add(request.d('FocusSkin', i477[i + 0]));
  }
  i470.SkinsOnDone = i476
  var i479 = i471[15]
  var i478 = new (System.Collections.Generic.List$1(Bridge.ns('FocusAnim')))
  for(var i = 0; i < i479.length; i += 1) {
    i478.add(request.d('FocusAnim', i479[i + 0]));
  }
  i470.AnimsOnDone = i478
  var i481 = i471[16]
  var i480 = new (System.Collections.Generic.List$1(Bridge.ns('FocusSfx')))
  for(var i = 0; i < i481.length; i += 1) {
    i480.add(request.d('FocusSfx', i481[i + 0]));
  }
  i470.DoneSfx = i480
  return i470
}

Deserializers["FocusSkin"] = function (request, data, root) {
  var i486 = root || request.c( 'FocusSkin' )
  var i487 = data
  request.r(i487[0], i487[1], 0, i486, 'Skeleton')
  i486.Skin = i487[2]
  return i486
}

Deserializers["FocusAnim"] = function (request, data, root) {
  var i490 = root || request.c( 'FocusAnim' )
  var i491 = data
  request.r(i491[0], i491[1], 0, i490, 'Skeleton')
  i490.Anim = i491[2]
  i490.Time = i491[3]
  i490.Next = i491[4]
  return i490
}

Deserializers["FocusSfx"] = function (request, data, root) {
  var i494 = root || request.c( 'FocusSfx' )
  var i495 = data
  request.r(i495[0], i495[1], 0, i494, 'Clip')
  i494.Delay = i495[2]
  return i494
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i496 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i497 = data
  request.r(i497[0], i497[1], 0, i496, 'skeletonDataAsset')
  request.r(i497[2], i497[3], 0, i496, 'additiveMaterial')
  request.r(i497[4], i497[5], 0, i496, 'multiplyMaterial')
  request.r(i497[6], i497[7], 0, i496, 'screenMaterial')
  i496.forceAdditiveMaterial = !!i497[8]
  i496.initialSkinName = i497[9]
  i496.initialFlipX = !!i497[10]
  i496.initialFlipY = !!i497[11]
  i496.startingAnimation = i497[12]
  i496.startingLoop = !!i497[13]
  i496.timeScale = i497[14]
  i496.freeze = !!i497[15]
  i496.layoutScaleMode = i497[16]
  i496.updateWhenInvisible = i497[17]
  i496.allowMultipleCanvasRenderers = !!i497[18]
  var i499 = i497[19]
  var i498 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i499.length; i += 2) {
  request.r(i499[i + 0], i499[i + 1], 1, i498, '')
  }
  i496.canvasRenderers = i498
  i496.enableSeparatorSlots = !!i497[20]
  i496.updateSeparatorPartLocation = !!i497[21]
  i496.updateSeparatorPartScale = !!i497[22]
  i496.disableMeshAssignmentOnOverride = !!i497[23]
  i496.m_SkeletonColor = new pc.Color(i497[24], i497[25], i497[26], i497[27])
  i496.referenceSize = new pc.Vec2( i497[28], i497[29] )
  i496.pivotOffset = new pc.Vec2( i497[30], i497[31] )
  i496.referenceScale = i497[32]
  i496.layoutScale = i497[33]
  i496.rectTransformSize = new pc.Vec2( i497[34], i497[35] )
  i496.editReferenceRect = !!i497[36]
  var i501 = i497[37]
  var i500 = []
  for(var i = 0; i < i501.length; i += 1) {
    i500.push( i501[i + 0] );
  }
  i496.separatorSlotNames = i500
  var i503 = i497[38]
  var i502 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i503.length; i += 2) {
  request.r(i503[i + 0], i503[i + 1], 1, i502, '')
  }
  i496.separatorParts = i502
  i496.physicsPositionInheritanceFactor = new pc.Vec2( i497[39], i497[40] )
  i496.physicsRotationInheritanceFactor = i497[41]
  request.r(i497[42], i497[43], 0, i496, 'physicsMovementRelativeTo')
  i496.meshGenerator = request.d('Spine.Unity.MeshGenerator', i497[44], i496.meshGenerator)
  i496.updateTiming = i497[45]
  i496.unscaledTime = !!i497[46]
  request.r(i497[47], i497[48], 0, i496, 'm_Material')
  i496.m_Maskable = !!i497[49]
  i496.m_Color = new pc.Color(i497[50], i497[51], i497[52], i497[53])
  i496.m_RaycastTarget = !!i497[54]
  i496.m_RaycastPadding = new pc.Vec4( i497[55], i497[56], i497[57], i497[58] )
  return i496
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i510 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i511 = data
  i510.settings = request.d('Spine.Unity.MeshGenerator+Settings', i511[0], i510.settings)
  return i510
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i512 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i513 = data
  i512.useClipping = !!i513[0]
  i512.zSpacing = i513[1]
  i512.tintBlack = !!i513[2]
  i512.canvasGroupCompatible = !!i513[3]
  i512.pmaVertexColors = !!i513[4]
  i512.addNormals = !!i513[5]
  i512.calculateTangents = !!i513[6]
  i512.immutableTriangles = !!i513[7]
  return i512
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i514 = root || request.c( 'UnityEngine.UI.Button' )
  var i515 = data
  i514.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i515[0], i514.m_OnClick)
  i514.m_Navigation = request.d('UnityEngine.UI.Navigation', i515[1], i514.m_Navigation)
  i514.m_Transition = i515[2]
  i514.m_Colors = request.d('UnityEngine.UI.ColorBlock', i515[3], i514.m_Colors)
  i514.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i515[4], i514.m_SpriteState)
  i514.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i515[5], i514.m_AnimationTriggers)
  i514.m_Interactable = !!i515[6]
  request.r(i515[7], i515[8], 0, i514, 'm_TargetGraphic')
  return i514
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i516 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i517 = data
  i516.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i517[0], i516.m_PersistentCalls)
  return i516
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i518 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i519 = data
  i518.targetIsSelf = !!i519[0]
  request.r(i519[1], i519[2], 0, i518, 'targetGO')
  i518.tweenTargetIsTargetGO = !!i519[3]
  i518.delay = i519[4]
  i518.duration = i519[5]
  i518.easeType = i519[6]
  i518.easeCurve = new pc.AnimationCurve( { keys_flow: i519[7] } )
  i518.loopType = i519[8]
  i518.loops = i519[9]
  i518.id = i519[10]
  i518.isRelative = !!i519[11]
  i518.isFrom = !!i519[12]
  i518.isIndependentUpdate = !!i519[13]
  i518.autoKill = !!i519[14]
  i518.autoGenerate = !!i519[15]
  i518.isActive = !!i519[16]
  i518.isValid = !!i519[17]
  request.r(i519[18], i519[19], 0, i518, 'target')
  i518.animationType = i519[20]
  i518.targetType = i519[21]
  i518.forcedTargetType = i519[22]
  i518.autoPlay = !!i519[23]
  i518.useTargetAsV3 = !!i519[24]
  i518.endValueFloat = i519[25]
  i518.endValueV3 = new pc.Vec3( i519[26], i519[27], i519[28] )
  i518.endValueV2 = new pc.Vec2( i519[29], i519[30] )
  i518.endValueColor = new pc.Color(i519[31], i519[32], i519[33], i519[34])
  i518.endValueString = i519[35]
  i518.endValueRect = UnityEngine.Rect.MinMaxRect(i519[36], i519[37], i519[38], i519[39])
  request.r(i519[40], i519[41], 0, i518, 'endValueTransform')
  i518.optionalBool0 = !!i519[42]
  i518.optionalBool1 = !!i519[43]
  i518.optionalFloat0 = i519[44]
  i518.optionalInt0 = i519[45]
  i518.optionalRotationMode = i519[46]
  i518.optionalScrambleMode = i519[47]
  i518.optionalShakeRandomnessMode = i519[48]
  i518.optionalString = i519[49]
  i518.updateType = i519[50]
  i518.isSpeedBased = !!i519[51]
  i518.hasOnStart = !!i519[52]
  i518.hasOnPlay = !!i519[53]
  i518.hasOnUpdate = !!i519[54]
  i518.hasOnStepComplete = !!i519[55]
  i518.hasOnComplete = !!i519[56]
  i518.hasOnTweenCreated = !!i519[57]
  i518.hasOnRewind = !!i519[58]
  i518.onStart = request.d('UnityEngine.Events.UnityEvent', i519[59], i518.onStart)
  i518.onPlay = request.d('UnityEngine.Events.UnityEvent', i519[60], i518.onPlay)
  i518.onUpdate = request.d('UnityEngine.Events.UnityEvent', i519[61], i518.onUpdate)
  i518.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i519[62], i518.onStepComplete)
  i518.onComplete = request.d('UnityEngine.Events.UnityEvent', i519[63], i518.onComplete)
  i518.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i519[64], i518.onTweenCreated)
  i518.onRewind = request.d('UnityEngine.Events.UnityEvent', i519[65], i518.onRewind)
  return i518
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i520 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i521 = data
  i520.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i521[0], i520.m_PersistentCalls)
  return i520
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i522 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i523 = data
  request.r(i523[0], i523[1], 0, i522, 'clip')
  request.r(i523[2], i523[3], 0, i522, 'outputAudioMixerGroup')
  i522.playOnAwake = !!i523[4]
  i522.loop = !!i523[5]
  i522.time = i523[6]
  i522.volume = i523[7]
  i522.pitch = i523[8]
  i522.enabled = !!i523[9]
  return i522
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i524 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i525 = data
  request.r(i525[0], i525[1], 0, i524, 'm_ObjectArgument')
  i524.m_ObjectArgumentAssemblyTypeName = i525[2]
  i524.m_IntArgument = i525[3]
  i524.m_FloatArgument = i525[4]
  i524.m_StringArgument = i525[5]
  i524.m_BoolArgument = !!i525[6]
  return i524
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i526 = root || request.c( 'LayoutController' )
  var i527 = data
  request.r(i527[0], i527[1], 0, i526, 'CTA')
  i526.hide = !!i527[2]
  return i526
}

Deserializers["AudioController"] = function (request, data, root) {
  var i528 = root || request.c( 'AudioController' )
  var i529 = data
  request.r(i529[0], i529[1], 0, i528, 'BGM')
  request.r(i529[2], i529[3], 0, i528, 'musicSource')
  request.r(i529[4], i529[5], 0, i528, 'SFXPool')
  return i528
}

Deserializers["LunaController"] = function (request, data, root) {
  var i530 = root || request.c( 'LunaController' )
  var i531 = data
  i530.TimePlay = i531[0]
  i530.CountPlay = i531[1]
  i530.BGColor = new pc.Color(i531[2], i531[3], i531[4], i531[5])
  i530.GameBGColor = new pc.Color(i531[6], i531[7], i531[8], i531[9])
  i530.LevelTextColor = new pc.Color(i531[10], i531[11], i531[12], i531[13])
  i530.TitleTextColor = new pc.Color(i531[14], i531[15], i531[16], i531[17])
  i530.SubBGColor = new pc.Color(i531[18], i531[19], i531[20], i531[21])
  request.r(i531[22], i531[23], 0, i530, 'time')
  request.r(i531[24], i531[25], 0, i530, 'BGImage')
  request.r(i531[26], i531[27], 0, i530, 'GameBGImage')
  request.r(i531[28], i531[29], 0, i530, 'levelText')
  request.r(i531[30], i531[31], 0, i530, 'titleText')
  request.r(i531[32], i531[33], 0, i530, 'subBG')
  request.r(i531[34], i531[35], 0, i530, 'endCard')
  var i533 = i531[36]
  var i532 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i533.length; i += 2) {
  request.r(i533[i + 0], i533[i + 1], 1, i532, '')
  }
  i530.CTA = i532
  i530.count = i531[37]
  return i530
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i536 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i537 = data
  i536.ambientIntensity = i537[0]
  i536.reflectionIntensity = i537[1]
  i536.ambientMode = i537[2]
  i536.ambientLight = new pc.Color(i537[3], i537[4], i537[5], i537[6])
  i536.ambientSkyColor = new pc.Color(i537[7], i537[8], i537[9], i537[10])
  i536.ambientGroundColor = new pc.Color(i537[11], i537[12], i537[13], i537[14])
  i536.ambientEquatorColor = new pc.Color(i537[15], i537[16], i537[17], i537[18])
  i536.fogColor = new pc.Color(i537[19], i537[20], i537[21], i537[22])
  i536.fogEndDistance = i537[23]
  i536.fogStartDistance = i537[24]
  i536.fogDensity = i537[25]
  i536.fog = !!i537[26]
  request.r(i537[27], i537[28], 0, i536, 'skybox')
  i536.fogMode = i537[29]
  var i539 = i537[30]
  var i538 = []
  for(var i = 0; i < i539.length; i += 1) {
    i538.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i539[i + 0]) );
  }
  i536.lightmaps = i538
  i536.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i537[31], i536.lightProbes)
  i536.lightmapsMode = i537[32]
  i536.mixedBakeMode = i537[33]
  i536.environmentLightingMode = i537[34]
  i536.ambientProbe = new pc.SphericalHarmonicsL2(i537[35])
  request.r(i537[36], i537[37], 0, i536, 'customReflection')
  request.r(i537[38], i537[39], 0, i536, 'defaultReflection')
  i536.defaultReflectionMode = i537[40]
  i536.defaultReflectionResolution = i537[41]
  i536.sunLightObjectId = i537[42]
  i536.pixelLightCount = i537[43]
  i536.defaultReflectionHDR = !!i537[44]
  i536.hasLightDataAsset = !!i537[45]
  i536.hasManualGenerate = !!i537[46]
  return i536
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i542 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i543 = data
  request.r(i543[0], i543[1], 0, i542, 'lightmapColor')
  request.r(i543[2], i543[3], 0, i542, 'lightmapDirection')
  request.r(i543[4], i543[5], 0, i542, 'shadowMask')
  return i542
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i544 = root || new UnityEngine.LightProbes()
  var i545 = data
  return i544
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i552 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i553 = data
  var i555 = i553[0]
  var i554 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i555.length; i += 1) {
    i554.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i555[i + 0]));
  }
  i552.ShaderCompilationErrors = i554
  i552.name = i553[1]
  i552.guid = i553[2]
  var i557 = i553[3]
  var i556 = []
  for(var i = 0; i < i557.length; i += 1) {
    i556.push( i557[i + 0] );
  }
  i552.shaderDefinedKeywords = i556
  var i559 = i553[4]
  var i558 = []
  for(var i = 0; i < i559.length; i += 1) {
    i558.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i559[i + 0]) );
  }
  i552.passes = i558
  var i561 = i553[5]
  var i560 = []
  for(var i = 0; i < i561.length; i += 1) {
    i560.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i561[i + 0]) );
  }
  i552.usePasses = i560
  var i563 = i553[6]
  var i562 = []
  for(var i = 0; i < i563.length; i += 1) {
    i562.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i563[i + 0]) );
  }
  i552.defaultParameterValues = i562
  request.r(i553[7], i553[8], 0, i552, 'unityFallbackShader')
  i552.readDepth = !!i553[9]
  i552.hasDepthOnlyPass = !!i553[10]
  i552.isCreatedByShaderGraph = !!i553[11]
  i552.disableBatching = !!i553[12]
  i552.compiled = !!i553[13]
  return i552
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i566 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i567 = data
  i566.shaderName = i567[0]
  i566.errorMessage = i567[1]
  return i566
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i570 = root || new pc.UnityShaderPass()
  var i571 = data
  i570.id = i571[0]
  i570.subShaderIndex = i571[1]
  i570.name = i571[2]
  i570.passType = i571[3]
  i570.grabPassTextureName = i571[4]
  i570.usePass = !!i571[5]
  i570.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i571[6], i570.zTest)
  i570.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i571[7], i570.zWrite)
  i570.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i571[8], i570.culling)
  i570.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i571[9], i570.blending)
  i570.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i571[10], i570.alphaBlending)
  i570.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i571[11], i570.colorWriteMask)
  i570.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i571[12], i570.offsetUnits)
  i570.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i571[13], i570.offsetFactor)
  i570.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i571[14], i570.stencilRef)
  i570.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i571[15], i570.stencilReadMask)
  i570.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i571[16], i570.stencilWriteMask)
  i570.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i571[17], i570.stencilOp)
  i570.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i571[18], i570.stencilOpFront)
  i570.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i571[19], i570.stencilOpBack)
  var i573 = i571[20]
  var i572 = []
  for(var i = 0; i < i573.length; i += 1) {
    i572.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i573[i + 0]) );
  }
  i570.tags = i572
  var i575 = i571[21]
  var i574 = []
  for(var i = 0; i < i575.length; i += 1) {
    i574.push( i575[i + 0] );
  }
  i570.passDefinedKeywords = i574
  var i577 = i571[22]
  var i576 = []
  for(var i = 0; i < i577.length; i += 1) {
    i576.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i577[i + 0]) );
  }
  i570.passDefinedKeywordGroups = i576
  var i579 = i571[23]
  var i578 = []
  for(var i = 0; i < i579.length; i += 1) {
    i578.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i579[i + 0]) );
  }
  i570.variants = i578
  var i581 = i571[24]
  var i580 = []
  for(var i = 0; i < i581.length; i += 1) {
    i580.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i581[i + 0]) );
  }
  i570.excludedVariants = i580
  i570.hasDepthReader = !!i571[25]
  return i570
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i582 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i583 = data
  i582.val = i583[0]
  i582.name = i583[1]
  return i582
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i584 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i585 = data
  i584.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i585[0], i584.src)
  i584.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i585[1], i584.dst)
  i584.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i585[2], i584.op)
  return i584
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i586 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i587 = data
  i586.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i587[0], i586.pass)
  i586.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i587[1], i586.fail)
  i586.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i587[2], i586.zFail)
  i586.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i587[3], i586.comp)
  return i586
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i590 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i591 = data
  i590.name = i591[0]
  i590.value = i591[1]
  return i590
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i594 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i595 = data
  var i597 = i595[0]
  var i596 = []
  for(var i = 0; i < i597.length; i += 1) {
    i596.push( i597[i + 0] );
  }
  i594.keywords = i596
  i594.hasDiscard = !!i595[1]
  return i594
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i600 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i601 = data
  i600.passId = i601[0]
  i600.subShaderIndex = i601[1]
  var i603 = i601[2]
  var i602 = []
  for(var i = 0; i < i603.length; i += 1) {
    i602.push( i603[i + 0] );
  }
  i600.keywords = i602
  i600.vertexProgram = i601[3]
  i600.fragmentProgram = i601[4]
  i600.exportedForWebGl2 = !!i601[5]
  i600.readDepth = !!i601[6]
  return i600
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i606 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i607 = data
  request.r(i607[0], i607[1], 0, i606, 'shader')
  i606.pass = i607[2]
  return i606
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i610 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i611 = data
  i610.name = i611[0]
  i610.type = i611[1]
  i610.value = new pc.Vec4( i611[2], i611[3], i611[4], i611[5] )
  i610.textureValue = i611[6]
  i610.shaderPropertyFlag = i611[7]
  return i610
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i612 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i613 = data
  i612.name = i613[0]
  request.r(i613[1], i613[2], 0, i612, 'texture')
  i612.aabb = i613[3]
  i612.vertices = i613[4]
  i612.triangles = i613[5]
  i612.textureRect = UnityEngine.Rect.MinMaxRect(i613[6], i613[7], i613[8], i613[9])
  i612.packedRect = UnityEngine.Rect.MinMaxRect(i613[10], i613[11], i613[12], i613[13])
  i612.border = new pc.Vec4( i613[14], i613[15], i613[16], i613[17] )
  i612.transparency = i613[18]
  i612.bounds = i613[19]
  i612.pixelsPerUnit = i613[20]
  i612.textureWidth = i613[21]
  i612.textureHeight = i613[22]
  i612.nativeSize = new pc.Vec2( i613[23], i613[24] )
  i612.pivot = new pc.Vec2( i613[25], i613[26] )
  i612.textureRectOffset = new pc.Vec2( i613[27], i613[28] )
  return i612
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i614 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i615 = data
  i614.name = i615[0]
  return i614
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i616 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i617 = data
  i616.name = i617[0]
  i616.ascent = i617[1]
  i616.originalLineHeight = i617[2]
  i616.fontSize = i617[3]
  var i619 = i617[4]
  var i618 = []
  for(var i = 0; i < i619.length; i += 1) {
    i618.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i619[i + 0]) );
  }
  i616.characterInfo = i618
  request.r(i617[5], i617[6], 0, i616, 'texture')
  i616.originalFontSize = i617[7]
  return i616
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i622 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i623 = data
  i622.index = i623[0]
  i622.advance = i623[1]
  i622.bearing = i623[2]
  i622.glyphWidth = i623[3]
  i622.glyphHeight = i623[4]
  i622.minX = i623[5]
  i622.maxX = i623[6]
  i622.minY = i623[7]
  i622.maxY = i623[8]
  i622.uvBottomLeftX = i623[9]
  i622.uvBottomLeftY = i623[10]
  i622.uvBottomRightX = i623[11]
  i622.uvBottomRightY = i623[12]
  i622.uvTopLeftX = i623[13]
  i622.uvTopLeftY = i623[14]
  i622.uvTopRightX = i623[15]
  i622.uvTopRightY = i623[16]
  return i622
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i624 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i625 = data
  i624.name = i625[0]
  i624.bytes64 = i625[1]
  i624.data = i625[2]
  return i624
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i626 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i627 = data
  var i629 = i627[0]
  var i628 = []
  for(var i = 0; i < i629.length; i += 2) {
  request.r(i629[i + 0], i629[i + 1], 2, i628, '')
  }
  i626.atlasAssets = i628
  i626.scale = i627[1]
  request.r(i627[2], i627[3], 0, i626, 'skeletonJSON')
  i626.isUpgradingBlendModeMaterials = !!i627[4]
  i626.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i627[5], i626.blendModeMaterials)
  var i631 = i627[6]
  var i630 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i631.length; i += 2) {
  request.r(i631[i + 0], i631[i + 1], 1, i630, '')
  }
  i626.skeletonDataModifiers = i630
  var i633 = i627[7]
  var i632 = []
  for(var i = 0; i < i633.length; i += 1) {
    i632.push( i633[i + 0] );
  }
  i626.fromAnimation = i632
  var i635 = i627[8]
  var i634 = []
  for(var i = 0; i < i635.length; i += 1) {
    i634.push( i635[i + 0] );
  }
  i626.toAnimation = i634
  i626.duration = i627[9]
  i626.defaultMix = i627[10]
  request.r(i627[11], i627[12], 0, i626, 'controller')
  return i626
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i638 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i639 = data
  i638.applyAdditiveMaterial = !!i639[0]
  var i641 = i639[1]
  var i640 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i641.length; i += 1) {
    i640.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i641[i + 0]));
  }
  i638.additiveMaterials = i640
  var i643 = i639[2]
  var i642 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i643.length; i += 1) {
    i642.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i643[i + 0]));
  }
  i638.multiplyMaterials = i642
  var i645 = i639[3]
  var i644 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i645.length; i += 1) {
    i644.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i645[i + 0]));
  }
  i638.screenMaterials = i644
  i638.requiresBlendModeMaterials = !!i639[4]
  return i638
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i648 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i649 = data
  i648.pageName = i649[0]
  request.r(i649[1], i649[2], 0, i648, 'material')
  return i648
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i652 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i653 = data
  request.r(i653[0], i653[1], 0, i652, 'atlasFile')
  var i655 = i653[2]
  var i654 = []
  for(var i = 0; i < i655.length; i += 2) {
  request.r(i655[i + 0], i655[i + 1], 2, i654, '')
  }
  i652.materials = i654
  i652.textureLoadingMode = i653[3]
  request.r(i653[4], i653[5], 0, i652, 'onDemandTextureLoader')
  return i652
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i658 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i659 = data
  i658.useSafeMode = !!i659[0]
  i658.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i659[1], i658.safeModeOptions)
  i658.timeScale = i659[2]
  i658.unscaledTimeScale = i659[3]
  i658.useSmoothDeltaTime = !!i659[4]
  i658.maxSmoothUnscaledTime = i659[5]
  i658.rewindCallbackMode = i659[6]
  i658.showUnityEditorReport = !!i659[7]
  i658.logBehaviour = i659[8]
  i658.drawGizmos = !!i659[9]
  i658.defaultRecyclable = !!i659[10]
  i658.defaultAutoPlay = i659[11]
  i658.defaultUpdateType = i659[12]
  i658.defaultTimeScaleIndependent = !!i659[13]
  i658.defaultEaseType = i659[14]
  i658.defaultEaseOvershootOrAmplitude = i659[15]
  i658.defaultEasePeriod = i659[16]
  i658.defaultAutoKill = !!i659[17]
  i658.defaultLoopType = i659[18]
  i658.debugMode = !!i659[19]
  i658.debugStoreTargetId = !!i659[20]
  i658.showPreviewPanel = !!i659[21]
  i658.storeSettingsLocation = i659[22]
  i658.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i659[23], i658.modules)
  i658.createASMDEF = !!i659[24]
  i658.showPlayingTweens = !!i659[25]
  i658.showPausedTweens = !!i659[26]
  return i658
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i660 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i661 = data
  i660.logBehaviour = i661[0]
  i660.nestedTweenFailureBehaviour = i661[1]
  return i660
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i662 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i663 = data
  i662.showPanel = !!i663[0]
  i662.audioEnabled = !!i663[1]
  i662.physicsEnabled = !!i663[2]
  i662.physics2DEnabled = !!i663[3]
  i662.spriteEnabled = !!i663[4]
  i662.uiEnabled = !!i663[5]
  i662.textMeshProEnabled = !!i663[6]
  i662.tk2DEnabled = !!i663[7]
  i662.deAudioEnabled = !!i663[8]
  i662.deUnityExtendedEnabled = !!i663[9]
  i662.epoOutlineEnabled = !!i663[10]
  return i662
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i664 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i665 = data
  var i667 = i665[0]
  var i666 = []
  for(var i = 0; i < i667.length; i += 1) {
    i666.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i667[i + 0]) );
  }
  i664.files = i666
  i664.componentToPrefabIds = i665[1]
  return i664
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i670 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i671 = data
  i670.path = i671[0]
  request.r(i671[1], i671[2], 0, i670, 'unityObject')
  return i670
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i672 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i673 = data
  var i675 = i673[0]
  var i674 = []
  for(var i = 0; i < i675.length; i += 1) {
    i674.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i675[i + 0]) );
  }
  i672.scriptsExecutionOrder = i674
  var i677 = i673[1]
  var i676 = []
  for(var i = 0; i < i677.length; i += 1) {
    i676.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i677[i + 0]) );
  }
  i672.sortingLayers = i676
  var i679 = i673[2]
  var i678 = []
  for(var i = 0; i < i679.length; i += 1) {
    i678.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i679[i + 0]) );
  }
  i672.cullingLayers = i678
  i672.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i673[3], i672.timeSettings)
  i672.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i673[4], i672.physicsSettings)
  i672.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i673[5], i672.physics2DSettings)
  i672.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i673[6], i672.qualitySettings)
  i672.enableRealtimeShadows = !!i673[7]
  i672.enableAutoInstancing = !!i673[8]
  i672.enableStaticBatching = !!i673[9]
  i672.enableDynamicBatching = !!i673[10]
  i672.usePreservativeDynamicBatching = !!i673[11]
  i672.lightmapEncodingQuality = i673[12]
  i672.desiredColorSpace = i673[13]
  var i681 = i673[14]
  var i680 = []
  for(var i = 0; i < i681.length; i += 1) {
    i680.push( i681[i + 0] );
  }
  i672.allTags = i680
  return i672
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i684 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i685 = data
  i684.name = i685[0]
  i684.value = i685[1]
  return i684
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i688 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i689 = data
  i688.id = i689[0]
  i688.name = i689[1]
  i688.value = i689[2]
  return i688
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i692 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i693 = data
  i692.id = i693[0]
  i692.name = i693[1]
  return i692
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i694 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i695 = data
  i694.fixedDeltaTime = i695[0]
  i694.maximumDeltaTime = i695[1]
  i694.timeScale = i695[2]
  i694.maximumParticleTimestep = i695[3]
  return i694
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i696 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i697 = data
  i696.gravity = new pc.Vec3( i697[0], i697[1], i697[2] )
  i696.defaultSolverIterations = i697[3]
  i696.bounceThreshold = i697[4]
  i696.autoSyncTransforms = !!i697[5]
  i696.autoSimulation = !!i697[6]
  var i699 = i697[7]
  var i698 = []
  for(var i = 0; i < i699.length; i += 1) {
    i698.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i699[i + 0]) );
  }
  i696.collisionMatrix = i698
  return i696
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i702 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i703 = data
  i702.enabled = !!i703[0]
  i702.layerId = i703[1]
  i702.otherLayerId = i703[2]
  return i702
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i704 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i705 = data
  request.r(i705[0], i705[1], 0, i704, 'material')
  i704.gravity = new pc.Vec2( i705[2], i705[3] )
  i704.positionIterations = i705[4]
  i704.velocityIterations = i705[5]
  i704.velocityThreshold = i705[6]
  i704.maxLinearCorrection = i705[7]
  i704.maxAngularCorrection = i705[8]
  i704.maxTranslationSpeed = i705[9]
  i704.maxRotationSpeed = i705[10]
  i704.baumgarteScale = i705[11]
  i704.baumgarteTOIScale = i705[12]
  i704.timeToSleep = i705[13]
  i704.linearSleepTolerance = i705[14]
  i704.angularSleepTolerance = i705[15]
  i704.defaultContactOffset = i705[16]
  i704.autoSimulation = !!i705[17]
  i704.queriesHitTriggers = !!i705[18]
  i704.queriesStartInColliders = !!i705[19]
  i704.callbacksOnDisable = !!i705[20]
  i704.reuseCollisionCallbacks = !!i705[21]
  i704.autoSyncTransforms = !!i705[22]
  var i707 = i705[23]
  var i706 = []
  for(var i = 0; i < i707.length; i += 1) {
    i706.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i707[i + 0]) );
  }
  i704.collisionMatrix = i706
  return i704
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i710 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i711 = data
  i710.enabled = !!i711[0]
  i710.layerId = i711[1]
  i710.otherLayerId = i711[2]
  return i710
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i712 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i713 = data
  var i715 = i713[0]
  var i714 = []
  for(var i = 0; i < i715.length; i += 1) {
    i714.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i715[i + 0]) );
  }
  i712.qualityLevels = i714
  var i717 = i713[1]
  var i716 = []
  for(var i = 0; i < i717.length; i += 1) {
    i716.push( i717[i + 0] );
  }
  i712.names = i716
  i712.shadows = i713[2]
  i712.anisotropicFiltering = i713[3]
  i712.antiAliasing = i713[4]
  i712.lodBias = i713[5]
  i712.shadowCascades = i713[6]
  i712.shadowDistance = i713[7]
  i712.shadowmaskMode = i713[8]
  i712.shadowProjection = i713[9]
  i712.shadowResolution = i713[10]
  i712.softParticles = !!i713[11]
  i712.softVegetation = !!i713[12]
  i712.activeColorSpace = i713[13]
  i712.desiredColorSpace = i713[14]
  i712.masterTextureLimit = i713[15]
  i712.maxQueuedFrames = i713[16]
  i712.particleRaycastBudget = i713[17]
  i712.pixelLightCount = i713[18]
  i712.realtimeReflectionProbes = !!i713[19]
  i712.shadowCascade2Split = i713[20]
  i712.shadowCascade4Split = new pc.Vec3( i713[21], i713[22], i713[23] )
  i712.streamingMipmapsActive = !!i713[24]
  i712.vSyncCount = i713[25]
  i712.asyncUploadBufferSize = i713[26]
  i712.asyncUploadTimeSlice = i713[27]
  i712.billboardsFaceCameraPosition = !!i713[28]
  i712.shadowNearPlaneOffset = i713[29]
  i712.streamingMipmapsMemoryBudget = i713[30]
  i712.maximumLODLevel = i713[31]
  i712.streamingMipmapsAddAllCameras = !!i713[32]
  i712.streamingMipmapsMaxLevelReduction = i713[33]
  i712.streamingMipmapsRenderersPerFrame = i713[34]
  i712.resolutionScalingFixedDPIFactor = i713[35]
  i712.streamingMipmapsMaxFileIORequests = i713[36]
  i712.currentQualityLevel = i713[37]
  return i712
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"35":[36],"37":[36],"38":[36],"39":[36],"40":[36],"41":[36],"42":[43],"44":[2],"45":[46],"47":[46],"48":[46],"49":[46],"50":[46],"51":[46],"52":[53],"54":[53],"55":[53],"56":[53],"57":[53],"58":[53],"59":[53],"60":[53],"61":[53],"62":[53],"63":[53],"64":[53],"65":[53],"66":[2],"67":[68],"69":[70],"71":[70],"8":[7],"72":[21],"73":[74],"75":[7],"76":[11,7],"77":[68],"21":[11,7],"78":[79,68],"80":[68],"81":[68,82],"83":[46],"84":[53],"85":[74],"86":[87],"88":[89],"90":[2],"91":[92],"93":[7],"94":[68,7],"95":[7,11],"96":[7],"97":[11,7],"98":[68],"99":[11,7],"100":[7],"101":[102],"103":[102],"104":[102],"105":[7],"106":[7],"10":[8],"12":[11,7],"107":[7],"9":[8],"108":[7],"109":[7],"110":[7],"111":[7],"112":[7],"113":[7],"114":[7],"17":[7],"115":[7],"116":[11,7],"117":[7],"118":[7],"119":[7],"16":[7],"13":[11,7],"120":[7],"121":[5],"122":[5],"6":[5],"123":[5],"124":[2],"125":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","UnityEngine.MonoBehaviour","FocusGameController","UnityEngine.GameObject","Spine.Unity.SkeletonGraphic","UnityEngine.AudioClip","UnityEngine.UI.Button","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","DG.Tweening.DOTweenAnimation","UnityEngine.AudioSource","LayoutController","AudioController","UnityEngine.Transform","LunaController","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonSubmeshGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonRenderer","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "08/04/2026 10:21:04";

Deserializers.lunaDaysRunning = "126.9";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_HuyNQ_TPBT_V02_NgocNDL";

Deserializers.lunaAppID = "39964";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1937";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4876";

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

Deserializers.buildID = "6ad7c4e7-e54b-4382-ab9f-a2a8bad9ed5c";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

