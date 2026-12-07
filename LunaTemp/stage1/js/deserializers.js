var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i366 = root || request.c( 'UnityEngine.JointSpring' )
  var i367 = data
  i366.spring = i367[0]
  i366.damper = i367[1]
  i366.targetPosition = i367[2]
  return i366
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i368 = root || request.c( 'UnityEngine.JointMotor' )
  var i369 = data
  i368.m_TargetVelocity = i369[0]
  i368.m_Force = i369[1]
  i368.m_FreeSpin = i369[2]
  return i368
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i370 = root || request.c( 'UnityEngine.JointLimits' )
  var i371 = data
  i370.m_Min = i371[0]
  i370.m_Max = i371[1]
  i370.m_Bounciness = i371[2]
  i370.m_BounceMinVelocity = i371[3]
  i370.m_ContactDistance = i371[4]
  i370.minBounce = i371[5]
  i370.maxBounce = i371[6]
  return i370
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i372 = root || request.c( 'UnityEngine.JointDrive' )
  var i373 = data
  i372.m_PositionSpring = i373[0]
  i372.m_PositionDamper = i373[1]
  i372.m_MaximumForce = i373[2]
  i372.m_UseAcceleration = i373[3]
  return i372
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i374 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i375 = data
  i374.m_Spring = i375[0]
  i374.m_Damper = i375[1]
  return i374
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i376 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i377 = data
  i376.m_Limit = i377[0]
  i376.m_Bounciness = i377[1]
  i376.m_ContactDistance = i377[2]
  return i376
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i378 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i379 = data
  i378.m_ExtremumSlip = i379[0]
  i378.m_ExtremumValue = i379[1]
  i378.m_AsymptoteSlip = i379[2]
  i378.m_AsymptoteValue = i379[3]
  i378.m_Stiffness = i379[4]
  return i378
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i380 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i381 = data
  i380.m_LowerAngle = i381[0]
  i380.m_UpperAngle = i381[1]
  return i380
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i382 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i383 = data
  i382.m_MotorSpeed = i383[0]
  i382.m_MaximumMotorTorque = i383[1]
  return i382
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i384 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i385 = data
  i384.m_DampingRatio = i385[0]
  i384.m_Frequency = i385[1]
  i384.m_Angle = i385[2]
  return i384
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i386 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i387 = data
  i386.m_LowerTranslation = i387[0]
  i386.m_UpperTranslation = i387[1]
  return i386
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i388 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i389 = data
  i388.name = i389[0]
  i388.width = i389[1]
  i388.height = i389[2]
  i388.mipmapCount = i389[3]
  i388.anisoLevel = i389[4]
  i388.filterMode = i389[5]
  i388.hdr = !!i389[6]
  i388.format = i389[7]
  i388.wrapMode = i389[8]
  i388.alphaIsTransparency = !!i389[9]
  i388.alphaSource = i389[10]
  i388.graphicsFormat = i389[11]
  i388.sRGBTexture = !!i389[12]
  i388.desiredColorSpace = i389[13]
  i388.wrapU = i389[14]
  i388.wrapV = i389[15]
  return i388
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i390 = root || new pc.UnityMaterial()
  var i391 = data
  i390.name = i391[0]
  request.r(i391[1], i391[2], 0, i390, 'shader')
  i390.renderQueue = i391[3]
  i390.enableInstancing = !!i391[4]
  var i393 = i391[5]
  var i392 = []
  for(var i = 0; i < i393.length; i += 1) {
    i392.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i393[i + 0]) );
  }
  i390.floatParameters = i392
  var i395 = i391[6]
  var i394 = []
  for(var i = 0; i < i395.length; i += 1) {
    i394.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i395[i + 0]) );
  }
  i390.colorParameters = i394
  var i397 = i391[7]
  var i396 = []
  for(var i = 0; i < i397.length; i += 1) {
    i396.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i397[i + 0]) );
  }
  i390.vectorParameters = i396
  var i399 = i391[8]
  var i398 = []
  for(var i = 0; i < i399.length; i += 1) {
    i398.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i399[i + 0]) );
  }
  i390.textureParameters = i398
  var i401 = i391[9]
  var i400 = []
  for(var i = 0; i < i401.length; i += 1) {
    i400.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i401[i + 0]) );
  }
  i390.materialFlags = i400
  return i390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i404 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i405 = data
  i404.name = i405[0]
  i404.value = i405[1]
  return i404
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i408 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i409 = data
  i408.name = i409[0]
  i408.value = new pc.Color(i409[1], i409[2], i409[3], i409[4])
  return i408
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i412 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i413 = data
  i412.name = i413[0]
  i412.value = new pc.Vec4( i413[1], i413[2], i413[3], i413[4] )
  return i412
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i416 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i417 = data
  i416.name = i417[0]
  request.r(i417[1], i417[2], 0, i416, 'value')
  return i416
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i420 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i421 = data
  i420.name = i421[0]
  i420.enabled = !!i421[1]
  return i420
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i423 = data
  i422.name = i423[0]
  i422.index = i423[1]
  i422.startup = !!i423[2]
  return i422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i424 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i425 = data
  i424.aspect = i425[0]
  i424.orthographic = !!i425[1]
  i424.orthographicSize = i425[2]
  i424.backgroundColor = new pc.Color(i425[3], i425[4], i425[5], i425[6])
  i424.nearClipPlane = i425[7]
  i424.farClipPlane = i425[8]
  i424.fieldOfView = i425[9]
  i424.depth = i425[10]
  i424.clearFlags = i425[11]
  i424.cullingMask = i425[12]
  i424.rect = i425[13]
  request.r(i425[14], i425[15], 0, i424, 'targetTexture')
  i424.usePhysicalProperties = !!i425[16]
  i424.focalLength = i425[17]
  i424.sensorSize = new pc.Vec2( i425[18], i425[19] )
  i424.lensShift = new pc.Vec2( i425[20], i425[21] )
  i424.gateFit = i425[22]
  i424.commandBufferCount = i425[23]
  i424.cameraType = i425[24]
  i424.enabled = !!i425[25]
  return i424
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i426 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i427 = data
  i426.name = i427[0]
  i426.tagId = i427[1]
  i426.enabled = !!i427[2]
  i426.isStatic = !!i427[3]
  i426.layer = i427[4]
  return i426
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i428 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i429 = data
  request.r(i429[0], i429[1], 0, i428, 'm_FirstSelected')
  i428.m_sendNavigationEvents = !!i429[2]
  i428.m_DragThreshold = i429[3]
  return i428
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i430 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i431 = data
  i430.m_HorizontalAxis = i431[0]
  i430.m_VerticalAxis = i431[1]
  i430.m_SubmitButton = i431[2]
  i430.m_CancelButton = i431[3]
  i430.m_InputActionsPerSecond = i431[4]
  i430.m_RepeatDelay = i431[5]
  i430.m_ForceModuleActive = !!i431[6]
  i430.m_SendPointerHoverToParent = !!i431[7]
  return i430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i432 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i433 = data
  i432.pivot = new pc.Vec2( i433[0], i433[1] )
  i432.anchorMin = new pc.Vec2( i433[2], i433[3] )
  i432.anchorMax = new pc.Vec2( i433[4], i433[5] )
  i432.sizeDelta = new pc.Vec2( i433[6], i433[7] )
  i432.anchoredPosition3D = new pc.Vec3( i433[8], i433[9], i433[10] )
  i432.rotation = new pc.Quat(i433[11], i433[12], i433[13], i433[14])
  i432.scale = new pc.Vec3( i433[15], i433[16], i433[17] )
  return i432
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i435 = data
  i434.planeDistance = i435[0]
  i434.referencePixelsPerUnit = i435[1]
  i434.isFallbackOverlay = !!i435[2]
  i434.renderMode = i435[3]
  i434.renderOrder = i435[4]
  i434.sortingLayerName = i435[5]
  i434.sortingOrder = i435[6]
  i434.scaleFactor = i435[7]
  request.r(i435[8], i435[9], 0, i434, 'worldCamera')
  i434.overrideSorting = !!i435[10]
  i434.pixelPerfect = !!i435[11]
  i434.targetDisplay = i435[12]
  i434.overridePixelPerfect = !!i435[13]
  i434.enabled = !!i435[14]
  return i434
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i436 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i437 = data
  i436.m_UiScaleMode = i437[0]
  i436.m_ReferencePixelsPerUnit = i437[1]
  i436.m_ScaleFactor = i437[2]
  i436.m_ReferenceResolution = new pc.Vec2( i437[3], i437[4] )
  i436.m_ScreenMatchMode = i437[5]
  i436.m_MatchWidthOrHeight = i437[6]
  i436.m_PhysicalUnit = i437[7]
  i436.m_FallbackScreenDPI = i437[8]
  i436.m_DefaultSpriteDPI = i437[9]
  i436.m_DynamicPixelsPerUnit = i437[10]
  i436.m_PresetInfoIsWorld = !!i437[11]
  return i436
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i438 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i439 = data
  i438.m_IgnoreReversedGraphics = !!i439[0]
  i438.m_BlockingObjects = i439[1]
  i438.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i439[2] )
  return i438
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i440 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i441 = data
  i440.cullTransparentMesh = !!i441[0]
  return i440
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i442 = root || request.c( 'UnityEngine.UI.Image' )
  var i443 = data
  request.r(i443[0], i443[1], 0, i442, 'm_Sprite')
  i442.m_Type = i443[2]
  i442.m_PreserveAspect = !!i443[3]
  i442.m_FillCenter = !!i443[4]
  i442.m_FillMethod = i443[5]
  i442.m_FillAmount = i443[6]
  i442.m_FillClockwise = !!i443[7]
  i442.m_FillOrigin = i443[8]
  i442.m_UseSpriteMesh = !!i443[9]
  i442.m_PixelsPerUnitMultiplier = i443[10]
  request.r(i443[11], i443[12], 0, i442, 'm_Material')
  i442.m_Maskable = !!i443[13]
  i442.m_Color = new pc.Color(i443[14], i443[15], i443[16], i443[17])
  i442.m_RaycastTarget = !!i443[18]
  i442.m_RaycastPadding = new pc.Vec4( i443[19], i443[20], i443[21], i443[22] )
  return i442
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i444 = root || request.c( 'UnityEngine.UI.Text' )
  var i445 = data
  i444.m_FontData = request.d('UnityEngine.UI.FontData', i445[0], i444.m_FontData)
  i444.m_Text = i445[1]
  request.r(i445[2], i445[3], 0, i444, 'm_Material')
  i444.m_Maskable = !!i445[4]
  i444.m_Color = new pc.Color(i445[5], i445[6], i445[7], i445[8])
  i444.m_RaycastTarget = !!i445[9]
  i444.m_RaycastPadding = new pc.Vec4( i445[10], i445[11], i445[12], i445[13] )
  return i444
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i446 = root || request.c( 'UnityEngine.UI.FontData' )
  var i447 = data
  request.r(i447[0], i447[1], 0, i446, 'm_Font')
  i446.m_FontSize = i447[2]
  i446.m_FontStyle = i447[3]
  i446.m_BestFit = !!i447[4]
  i446.m_MinSize = i447[5]
  i446.m_MaxSize = i447[6]
  i446.m_Alignment = i447[7]
  i446.m_AlignByGeometry = !!i447[8]
  i446.m_RichText = !!i447[9]
  i446.m_HorizontalOverflow = i447[10]
  i446.m_VerticalOverflow = i447[11]
  i446.m_LineSpacing = i447[12]
  return i446
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i448 = root || request.c( 'UnityEngine.UI.Slider' )
  var i449 = data
  request.r(i449[0], i449[1], 0, i448, 'm_FillRect')
  request.r(i449[2], i449[3], 0, i448, 'm_HandleRect')
  i448.m_Direction = i449[4]
  i448.m_MinValue = i449[5]
  i448.m_MaxValue = i449[6]
  i448.m_WholeNumbers = !!i449[7]
  i448.m_Value = i449[8]
  i448.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i449[9], i448.m_OnValueChanged)
  i448.m_Navigation = request.d('UnityEngine.UI.Navigation', i449[10], i448.m_Navigation)
  i448.m_Transition = i449[11]
  i448.m_Colors = request.d('UnityEngine.UI.ColorBlock', i449[12], i448.m_Colors)
  i448.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i449[13], i448.m_SpriteState)
  i448.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i449[14], i448.m_AnimationTriggers)
  i448.m_Interactable = !!i449[15]
  request.r(i449[16], i449[17], 0, i448, 'm_TargetGraphic')
  return i448
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i450 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i451 = data
  i450.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i451[0], i450.m_PersistentCalls)
  return i450
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i452 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i453 = data
  var i455 = i453[0]
  var i454 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i455.length; i += 1) {
    i454.add(request.d('UnityEngine.Events.PersistentCall', i455[i + 0]));
  }
  i452.m_Calls = i454
  return i452
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i458 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i459 = data
  request.r(i459[0], i459[1], 0, i458, 'm_Target')
  i458.m_TargetAssemblyTypeName = i459[2]
  i458.m_MethodName = i459[3]
  i458.m_Mode = i459[4]
  i458.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i459[5], i458.m_Arguments)
  i458.m_CallState = i459[6]
  return i458
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i460 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i461 = data
  i460.m_Mode = i461[0]
  i460.m_WrapAround = !!i461[1]
  request.r(i461[2], i461[3], 0, i460, 'm_SelectOnUp')
  request.r(i461[4], i461[5], 0, i460, 'm_SelectOnDown')
  request.r(i461[6], i461[7], 0, i460, 'm_SelectOnLeft')
  request.r(i461[8], i461[9], 0, i460, 'm_SelectOnRight')
  return i460
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i462 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i463 = data
  i462.m_NormalColor = new pc.Color(i463[0], i463[1], i463[2], i463[3])
  i462.m_HighlightedColor = new pc.Color(i463[4], i463[5], i463[6], i463[7])
  i462.m_PressedColor = new pc.Color(i463[8], i463[9], i463[10], i463[11])
  i462.m_SelectedColor = new pc.Color(i463[12], i463[13], i463[14], i463[15])
  i462.m_DisabledColor = new pc.Color(i463[16], i463[17], i463[18], i463[19])
  i462.m_ColorMultiplier = i463[20]
  i462.m_FadeDuration = i463[21]
  return i462
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i464 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i465 = data
  request.r(i465[0], i465[1], 0, i464, 'm_HighlightedSprite')
  request.r(i465[2], i465[3], 0, i464, 'm_PressedSprite')
  request.r(i465[4], i465[5], 0, i464, 'm_SelectedSprite')
  request.r(i465[6], i465[7], 0, i464, 'm_DisabledSprite')
  return i464
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i466 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i467 = data
  i466.m_NormalTrigger = i467[0]
  i466.m_HighlightedTrigger = i467[1]
  i466.m_PressedTrigger = i467[2]
  i466.m_SelectedTrigger = i467[3]
  i466.m_DisabledTrigger = i467[4]
  return i466
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i468 = root || request.c( 'UnityEngine.UI.Mask' )
  var i469 = data
  i468.m_ShowMaskGraphic = !!i469[0]
  return i468
}

Deserializers["Level96Gameplay"] = function (request, data, root) {
  var i470 = root || request.c( 'Level96Gameplay' )
  var i471 = data
  request.r(i471[0], i471[1], 0, i470, 'game')
  var i473 = i471[2]
  var i472 = []
  for(var i = 0; i < i473.length; i += 2) {
  request.r(i473[i + 0], i473[i + 1], 2, i472, '')
  }
  i470.clocks = i472
  request.r(i471[3], i471[4], 0, i470, 'heldClock')
  var i475 = i471[5]
  var i474 = []
  for(var i = 0; i < i475.length; i += 2) {
  request.r(i475[i + 0], i475[i + 1], 2, i474, '')
  }
  i470.targets = i474
  request.r(i471[6], i471[7], 0, i470, 'tutorialHand')
  request.r(i471[8], i471[9], 0, i470, 'exerciseTarget')
  request.r(i471[10], i471[11], 0, i470, 'doorArea')
  var i477 = i471[12]
  var i476 = []
  for(var i = 0; i < i477.length; i += 2) {
  request.r(i477[i + 0], i477[i + 1], 2, i476, '')
  }
  i470.characters = i476
  request.r(i471[13], i471[14], 0, i470, 'door')
  request.r(i471[15], i471[16], 0, i470, 'voice')
  request.r(i471[17], i471[18], 0, i470, 'doorOpenSound')
  var i479 = i471[19]
  var i478 = []
  for(var i = 0; i < i479.length; i += 2) {
  request.r(i479[i + 0], i479[i + 1], 2, i478, '')
  }
  i470.lines = i478
  var i481 = i471[20]
  var i480 = []
  for(var i = 0; i < i481.length; i += 1) {
    i480.push( i481[i + 0] );
  }
  i470.captions = i480
  return i470
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i490 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i491 = data
  request.r(i491[0], i491[1], 0, i490, 'clip')
  request.r(i491[2], i491[3], 0, i490, 'outputAudioMixerGroup')
  i490.playOnAwake = !!i491[4]
  i490.loop = !!i491[5]
  i490.time = i491[6]
  i490.volume = i491[7]
  i490.pitch = i491[8]
  i490.enabled = !!i491[9]
  return i490
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i492 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i493 = data
  request.r(i493[0], i493[1], 0, i492, 'skeletonDataAsset')
  request.r(i493[2], i493[3], 0, i492, 'additiveMaterial')
  request.r(i493[4], i493[5], 0, i492, 'multiplyMaterial')
  request.r(i493[6], i493[7], 0, i492, 'screenMaterial')
  i492.forceAdditiveMaterial = !!i493[8]
  i492.initialSkinName = i493[9]
  i492.initialFlipX = !!i493[10]
  i492.initialFlipY = !!i493[11]
  i492.startingAnimation = i493[12]
  i492.startingLoop = !!i493[13]
  i492.timeScale = i493[14]
  i492.freeze = !!i493[15]
  i492.layoutScaleMode = i493[16]
  i492.updateWhenInvisible = i493[17]
  i492.allowMultipleCanvasRenderers = !!i493[18]
  var i495 = i493[19]
  var i494 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i495.length; i += 2) {
  request.r(i495[i + 0], i495[i + 1], 1, i494, '')
  }
  i492.canvasRenderers = i494
  i492.enableSeparatorSlots = !!i493[20]
  i492.updateSeparatorPartLocation = !!i493[21]
  i492.updateSeparatorPartScale = !!i493[22]
  i492.disableMeshAssignmentOnOverride = !!i493[23]
  i492.m_SkeletonColor = new pc.Color(i493[24], i493[25], i493[26], i493[27])
  i492.referenceSize = new pc.Vec2( i493[28], i493[29] )
  i492.pivotOffset = new pc.Vec2( i493[30], i493[31] )
  i492.referenceScale = i493[32]
  i492.layoutScale = i493[33]
  i492.rectTransformSize = new pc.Vec2( i493[34], i493[35] )
  i492.editReferenceRect = !!i493[36]
  var i497 = i493[37]
  var i496 = []
  for(var i = 0; i < i497.length; i += 1) {
    i496.push( i497[i + 0] );
  }
  i492.separatorSlotNames = i496
  var i499 = i493[38]
  var i498 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i499.length; i += 2) {
  request.r(i499[i + 0], i499[i + 1], 1, i498, '')
  }
  i492.separatorParts = i498
  i492.physicsPositionInheritanceFactor = new pc.Vec2( i493[39], i493[40] )
  i492.physicsRotationInheritanceFactor = i493[41]
  request.r(i493[42], i493[43], 0, i492, 'physicsMovementRelativeTo')
  i492.meshGenerator = request.d('Spine.Unity.MeshGenerator', i493[44], i492.meshGenerator)
  i492.updateTiming = i493[45]
  i492.unscaledTime = !!i493[46]
  request.r(i493[47], i493[48], 0, i492, 'm_Material')
  i492.m_Maskable = !!i493[49]
  i492.m_Color = new pc.Color(i493[50], i493[51], i493[52], i493[53])
  i492.m_RaycastTarget = !!i493[54]
  i492.m_RaycastPadding = new pc.Vec4( i493[55], i493[56], i493[57], i493[58] )
  return i492
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i504 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i505 = data
  i504.settings = request.d('Spine.Unity.MeshGenerator+Settings', i505[0], i504.settings)
  return i504
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i506 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i507 = data
  i506.useClipping = !!i507[0]
  i506.zSpacing = i507[1]
  i506.tintBlack = !!i507[2]
  i506.canvasGroupCompatible = !!i507[3]
  i506.pmaVertexColors = !!i507[4]
  i506.addNormals = !!i507[5]
  i506.calculateTangents = !!i507[6]
  i506.immutableTriangles = !!i507[7]
  return i506
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i508 = root || request.c( 'UnityEngine.UI.Button' )
  var i509 = data
  i508.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i509[0], i508.m_OnClick)
  i508.m_Navigation = request.d('UnityEngine.UI.Navigation', i509[1], i508.m_Navigation)
  i508.m_Transition = i509[2]
  i508.m_Colors = request.d('UnityEngine.UI.ColorBlock', i509[3], i508.m_Colors)
  i508.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i509[4], i508.m_SpriteState)
  i508.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i509[5], i508.m_AnimationTriggers)
  i508.m_Interactable = !!i509[6]
  request.r(i509[7], i509[8], 0, i508, 'm_TargetGraphic')
  return i508
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i510 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i511 = data
  i510.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i511[0], i510.m_PersistentCalls)
  return i510
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i512 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i513 = data
  i512.targetIsSelf = !!i513[0]
  request.r(i513[1], i513[2], 0, i512, 'targetGO')
  i512.tweenTargetIsTargetGO = !!i513[3]
  i512.delay = i513[4]
  i512.duration = i513[5]
  i512.easeType = i513[6]
  i512.easeCurve = new pc.AnimationCurve( { keys_flow: i513[7] } )
  i512.loopType = i513[8]
  i512.loops = i513[9]
  i512.id = i513[10]
  i512.isRelative = !!i513[11]
  i512.isFrom = !!i513[12]
  i512.isIndependentUpdate = !!i513[13]
  i512.autoKill = !!i513[14]
  i512.autoGenerate = !!i513[15]
  i512.isActive = !!i513[16]
  i512.isValid = !!i513[17]
  request.r(i513[18], i513[19], 0, i512, 'target')
  i512.animationType = i513[20]
  i512.targetType = i513[21]
  i512.forcedTargetType = i513[22]
  i512.autoPlay = !!i513[23]
  i512.useTargetAsV3 = !!i513[24]
  i512.endValueFloat = i513[25]
  i512.endValueV3 = new pc.Vec3( i513[26], i513[27], i513[28] )
  i512.endValueV2 = new pc.Vec2( i513[29], i513[30] )
  i512.endValueColor = new pc.Color(i513[31], i513[32], i513[33], i513[34])
  i512.endValueString = i513[35]
  i512.endValueRect = UnityEngine.Rect.MinMaxRect(i513[36], i513[37], i513[38], i513[39])
  request.r(i513[40], i513[41], 0, i512, 'endValueTransform')
  i512.optionalBool0 = !!i513[42]
  i512.optionalBool1 = !!i513[43]
  i512.optionalFloat0 = i513[44]
  i512.optionalInt0 = i513[45]
  i512.optionalRotationMode = i513[46]
  i512.optionalScrambleMode = i513[47]
  i512.optionalShakeRandomnessMode = i513[48]
  i512.optionalString = i513[49]
  i512.updateType = i513[50]
  i512.isSpeedBased = !!i513[51]
  i512.hasOnStart = !!i513[52]
  i512.hasOnPlay = !!i513[53]
  i512.hasOnUpdate = !!i513[54]
  i512.hasOnStepComplete = !!i513[55]
  i512.hasOnComplete = !!i513[56]
  i512.hasOnTweenCreated = !!i513[57]
  i512.hasOnRewind = !!i513[58]
  i512.onStart = request.d('UnityEngine.Events.UnityEvent', i513[59], i512.onStart)
  i512.onPlay = request.d('UnityEngine.Events.UnityEvent', i513[60], i512.onPlay)
  i512.onUpdate = request.d('UnityEngine.Events.UnityEvent', i513[61], i512.onUpdate)
  i512.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i513[62], i512.onStepComplete)
  i512.onComplete = request.d('UnityEngine.Events.UnityEvent', i513[63], i512.onComplete)
  i512.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i513[64], i512.onTweenCreated)
  i512.onRewind = request.d('UnityEngine.Events.UnityEvent', i513[65], i512.onRewind)
  return i512
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i514 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i515 = data
  i514.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i515[0], i514.m_PersistentCalls)
  return i514
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i516 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i517 = data
  request.r(i517[0], i517[1], 0, i516, 'm_Texture')
  i516.m_UVRect = UnityEngine.Rect.MinMaxRect(i517[2], i517[3], i517[4], i517[5])
  request.r(i517[6], i517[7], 0, i516, 'm_Material')
  i516.m_Maskable = !!i517[8]
  i516.m_Color = new pc.Color(i517[9], i517[10], i517[11], i517[12])
  i516.m_RaycastTarget = !!i517[13]
  i516.m_RaycastPadding = new pc.Vec4( i517[14], i517[15], i517[16], i517[17] )
  return i516
}

Deserializers["LunaController"] = function (request, data, root) {
  var i518 = root || request.c( 'LunaController' )
  var i519 = data
  i518.TimePlay = i519[0]
  i518.CountPlay = i519[1]
  i518.BGColor = new pc.Color(i519[2], i519[3], i519[4], i519[5])
  i518.GameBGColor = new pc.Color(i519[6], i519[7], i519[8], i519[9])
  i518.LevelTextColor = new pc.Color(i519[10], i519[11], i519[12], i519[13])
  i518.TitleTextColor = new pc.Color(i519[14], i519[15], i519[16], i519[17])
  i518.SubBGColor = new pc.Color(i519[18], i519[19], i519[20], i519[21])
  request.r(i519[22], i519[23], 0, i518, 'Logo')
  i518.LogoScale = i519[24]
  var i521 = i519[25]
  var i520 = []
  for(var i = 0; i < i521.length; i += 2) {
  request.r(i521[i + 0], i521[i + 1], 2, i520, '')
  }
  i518.logoImages = i520
  request.r(i519[26], i519[27], 0, i518, 'time')
  request.r(i519[28], i519[29], 0, i518, 'BGImage')
  request.r(i519[30], i519[31], 0, i518, 'GameBGImage')
  request.r(i519[32], i519[33], 0, i518, 'levelText')
  request.r(i519[34], i519[35], 0, i518, 'titleText')
  request.r(i519[36], i519[37], 0, i518, 'subBG')
  request.r(i519[38], i519[39], 0, i518, 'endCard')
  var i523 = i519[40]
  var i522 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i523.length; i += 2) {
  request.r(i523[i + 0], i523[i + 1], 1, i522, '')
  }
  i518.CTA = i522
  i518.count = i519[41]
  i518.complete = !!i519[42]
  return i518
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i528 = root || request.c( 'LayoutController' )
  var i529 = data
  request.r(i529[0], i529[1], 0, i528, 'CTA')
  i528.hide = !!i529[2]
  return i528
}

Deserializers["AudioController"] = function (request, data, root) {
  var i530 = root || request.c( 'AudioController' )
  var i531 = data
  request.r(i531[0], i531[1], 0, i530, 'BGM')
  request.r(i531[2], i531[3], 0, i530, 'musicSource')
  request.r(i531[4], i531[5], 0, i530, 'SFXPool')
  return i530
}

Deserializers["GameController"] = function (request, data, root) {
  var i532 = root || request.c( 'GameController' )
  var i533 = data
  i532.OnEnd = request.d('System.Action', i533[0], i532.OnEnd)
  i532.OnComplete = request.d('System.Action', i533[1], i532.OnComplete)
  i532.OnRetry = request.d('System.Action', i533[2], i532.OnRetry)
  var i535 = i533[3]
  var i534 = new (System.Collections.Generic.List$1(Bridge.ns('AnimationController')))
  for(var i = 0; i < i535.length; i += 2) {
  request.r(i535[i + 0], i535[i + 1], 1, i534, '')
  }
  i532.skeletons = i534
  request.r(i533[4], i533[5], 0, i532, 'winScene')
  request.r(i533[6], i533[7], 0, i532, 'failScene')
  request.r(i533[8], i533[9], 0, i532, 'stepSound')
  i532.stepSoundVolume = i533[10]
  i532.complete = !!i533[11]
  i532.currentStep = i533[12]
  i532.maxStep = i533[13]
  request.r(i533[14], i533[15], 0, i532, 'normalStep')
  request.r(i533[16], i533[17], 0, i532, 'lastStep')
  request.r(i533[18], i533[19], 0, i532, 'currentStepText')
  request.r(i533[20], i533[21], 0, i532, 'maxStepText')
  request.r(i533[22], i533[23], 0, i532, 'slider')
  i532.DelayComplete = i533[24]
  i532.hideSubtitles = !!i533[25]
  i532.subTime = i533[26]
  i532.startSub = i533[27]
  var i537 = i533[28]
  var i536 = new (System.Collections.Generic.List$1(Bridge.ns('Sub')))
  for(var i = 0; i < i537.length; i += 1) {
    i536.add(request.d('Sub', i537[i + 0]));
  }
  i532.subs = i536
  request.r(i533[29], i533[30], 0, i532, 'sub')
  request.r(i533[31], i533[32], 0, i532, 'subText')
  return i532
}

Deserializers["System.Action"] = function (request, data, root) {
  var i538 = root || request.c( 'System.Action' )
  var i539 = data
  return i538
}

Deserializers["Sub"] = function (request, data, root) {
  var i544 = root || request.c( 'Sub' )
  var i545 = data
  request.r(i545[0], i545[1], 0, i544, 'Item')
  i544.Delay = i545[2]
  i544.SubText = i545[3]
  return i544
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i546 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i547 = data
  i546.ambientIntensity = i547[0]
  i546.reflectionIntensity = i547[1]
  i546.ambientMode = i547[2]
  i546.ambientLight = new pc.Color(i547[3], i547[4], i547[5], i547[6])
  i546.ambientSkyColor = new pc.Color(i547[7], i547[8], i547[9], i547[10])
  i546.ambientGroundColor = new pc.Color(i547[11], i547[12], i547[13], i547[14])
  i546.ambientEquatorColor = new pc.Color(i547[15], i547[16], i547[17], i547[18])
  i546.fogColor = new pc.Color(i547[19], i547[20], i547[21], i547[22])
  i546.fogEndDistance = i547[23]
  i546.fogStartDistance = i547[24]
  i546.fogDensity = i547[25]
  i546.fog = !!i547[26]
  request.r(i547[27], i547[28], 0, i546, 'skybox')
  i546.fogMode = i547[29]
  var i549 = i547[30]
  var i548 = []
  for(var i = 0; i < i549.length; i += 1) {
    i548.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i549[i + 0]) );
  }
  i546.lightmaps = i548
  i546.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i547[31], i546.lightProbes)
  i546.lightmapsMode = i547[32]
  i546.mixedBakeMode = i547[33]
  i546.environmentLightingMode = i547[34]
  i546.ambientProbe = new pc.SphericalHarmonicsL2(i547[35])
  request.r(i547[36], i547[37], 0, i546, 'customReflection')
  request.r(i547[38], i547[39], 0, i546, 'defaultReflection')
  i546.defaultReflectionMode = i547[40]
  i546.defaultReflectionResolution = i547[41]
  i546.sunLightObjectId = i547[42]
  i546.pixelLightCount = i547[43]
  i546.defaultReflectionHDR = !!i547[44]
  i546.hasLightDataAsset = !!i547[45]
  i546.hasManualGenerate = !!i547[46]
  return i546
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i552 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i553 = data
  request.r(i553[0], i553[1], 0, i552, 'lightmapColor')
  request.r(i553[2], i553[3], 0, i552, 'lightmapDirection')
  request.r(i553[4], i553[5], 0, i552, 'shadowMask')
  return i552
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i554 = root || new UnityEngine.LightProbes()
  var i555 = data
  return i554
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i562 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i563 = data
  var i565 = i563[0]
  var i564 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i565.length; i += 1) {
    i564.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i565[i + 0]));
  }
  i562.ShaderCompilationErrors = i564
  i562.name = i563[1]
  i562.guid = i563[2]
  var i567 = i563[3]
  var i566 = []
  for(var i = 0; i < i567.length; i += 1) {
    i566.push( i567[i + 0] );
  }
  i562.shaderDefinedKeywords = i566
  var i569 = i563[4]
  var i568 = []
  for(var i = 0; i < i569.length; i += 1) {
    i568.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i569[i + 0]) );
  }
  i562.passes = i568
  var i571 = i563[5]
  var i570 = []
  for(var i = 0; i < i571.length; i += 1) {
    i570.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i571[i + 0]) );
  }
  i562.usePasses = i570
  var i573 = i563[6]
  var i572 = []
  for(var i = 0; i < i573.length; i += 1) {
    i572.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i573[i + 0]) );
  }
  i562.defaultParameterValues = i572
  request.r(i563[7], i563[8], 0, i562, 'unityFallbackShader')
  i562.readDepth = !!i563[9]
  i562.hasDepthOnlyPass = !!i563[10]
  i562.isCreatedByShaderGraph = !!i563[11]
  i562.disableBatching = !!i563[12]
  i562.compiled = !!i563[13]
  return i562
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i576 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i577 = data
  i576.shaderName = i577[0]
  i576.errorMessage = i577[1]
  return i576
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i580 = root || new pc.UnityShaderPass()
  var i581 = data
  i580.id = i581[0]
  i580.subShaderIndex = i581[1]
  i580.name = i581[2]
  i580.passType = i581[3]
  i580.grabPassTextureName = i581[4]
  i580.usePass = !!i581[5]
  i580.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i581[6], i580.zTest)
  i580.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i581[7], i580.zWrite)
  i580.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i581[8], i580.culling)
  i580.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i581[9], i580.blending)
  i580.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i581[10], i580.alphaBlending)
  i580.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i581[11], i580.colorWriteMask)
  i580.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i581[12], i580.offsetUnits)
  i580.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i581[13], i580.offsetFactor)
  i580.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i581[14], i580.stencilRef)
  i580.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i581[15], i580.stencilReadMask)
  i580.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i581[16], i580.stencilWriteMask)
  i580.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i581[17], i580.stencilOp)
  i580.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i581[18], i580.stencilOpFront)
  i580.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i581[19], i580.stencilOpBack)
  var i583 = i581[20]
  var i582 = []
  for(var i = 0; i < i583.length; i += 1) {
    i582.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i583[i + 0]) );
  }
  i580.tags = i582
  var i585 = i581[21]
  var i584 = []
  for(var i = 0; i < i585.length; i += 1) {
    i584.push( i585[i + 0] );
  }
  i580.passDefinedKeywords = i584
  var i587 = i581[22]
  var i586 = []
  for(var i = 0; i < i587.length; i += 1) {
    i586.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i587[i + 0]) );
  }
  i580.passDefinedKeywordGroups = i586
  var i589 = i581[23]
  var i588 = []
  for(var i = 0; i < i589.length; i += 1) {
    i588.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i589[i + 0]) );
  }
  i580.variants = i588
  var i591 = i581[24]
  var i590 = []
  for(var i = 0; i < i591.length; i += 1) {
    i590.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i591[i + 0]) );
  }
  i580.excludedVariants = i590
  i580.hasDepthReader = !!i581[25]
  return i580
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i593 = data
  i592.val = i593[0]
  i592.name = i593[1]
  return i592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i594 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i595 = data
  i594.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i595[0], i594.src)
  i594.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i595[1], i594.dst)
  i594.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i595[2], i594.op)
  return i594
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i596 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i597 = data
  i596.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[0], i596.pass)
  i596.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[1], i596.fail)
  i596.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[2], i596.zFail)
  i596.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[3], i596.comp)
  return i596
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i600 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i601 = data
  i600.name = i601[0]
  i600.value = i601[1]
  return i600
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i604 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i605 = data
  var i607 = i605[0]
  var i606 = []
  for(var i = 0; i < i607.length; i += 1) {
    i606.push( i607[i + 0] );
  }
  i604.keywords = i606
  i604.hasDiscard = !!i605[1]
  return i604
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i610 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i611 = data
  i610.passId = i611[0]
  i610.subShaderIndex = i611[1]
  var i613 = i611[2]
  var i612 = []
  for(var i = 0; i < i613.length; i += 1) {
    i612.push( i613[i + 0] );
  }
  i610.keywords = i612
  i610.vertexProgram = i611[3]
  i610.fragmentProgram = i611[4]
  i610.exportedForWebGl2 = !!i611[5]
  i610.readDepth = !!i611[6]
  return i610
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i616 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i617 = data
  request.r(i617[0], i617[1], 0, i616, 'shader')
  i616.pass = i617[2]
  return i616
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i620 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i621 = data
  i620.name = i621[0]
  i620.type = i621[1]
  i620.value = new pc.Vec4( i621[2], i621[3], i621[4], i621[5] )
  i620.textureValue = i621[6]
  i620.shaderPropertyFlag = i621[7]
  return i620
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i622 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i623 = data
  i622.name = i623[0]
  request.r(i623[1], i623[2], 0, i622, 'texture')
  i622.aabb = i623[3]
  i622.vertices = i623[4]
  i622.triangles = i623[5]
  i622.textureRect = UnityEngine.Rect.MinMaxRect(i623[6], i623[7], i623[8], i623[9])
  i622.packedRect = UnityEngine.Rect.MinMaxRect(i623[10], i623[11], i623[12], i623[13])
  i622.border = new pc.Vec4( i623[14], i623[15], i623[16], i623[17] )
  i622.transparency = i623[18]
  i622.bounds = i623[19]
  i622.pixelsPerUnit = i623[20]
  i622.textureWidth = i623[21]
  i622.textureHeight = i623[22]
  i622.nativeSize = new pc.Vec2( i623[23], i623[24] )
  i622.pivot = new pc.Vec2( i623[25], i623[26] )
  i622.textureRectOffset = new pc.Vec2( i623[27], i623[28] )
  return i622
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i624 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i625 = data
  i624.name = i625[0]
  return i624
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i626 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i627 = data
  i626.name = i627[0]
  i626.ascent = i627[1]
  i626.originalLineHeight = i627[2]
  i626.fontSize = i627[3]
  var i629 = i627[4]
  var i628 = []
  for(var i = 0; i < i629.length; i += 1) {
    i628.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i629[i + 0]) );
  }
  i626.characterInfo = i628
  request.r(i627[5], i627[6], 0, i626, 'texture')
  i626.originalFontSize = i627[7]
  return i626
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i632 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i633 = data
  i632.index = i633[0]
  i632.advance = i633[1]
  i632.bearing = i633[2]
  i632.glyphWidth = i633[3]
  i632.glyphHeight = i633[4]
  i632.minX = i633[5]
  i632.maxX = i633[6]
  i632.minY = i633[7]
  i632.maxY = i633[8]
  i632.uvBottomLeftX = i633[9]
  i632.uvBottomLeftY = i633[10]
  i632.uvBottomRightX = i633[11]
  i632.uvBottomRightY = i633[12]
  i632.uvTopLeftX = i633[13]
  i632.uvTopLeftY = i633[14]
  i632.uvTopRightX = i633[15]
  i632.uvTopRightY = i633[16]
  return i632
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i634 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i635 = data
  i634.name = i635[0]
  i634.bytes64 = i635[1]
  i634.data = i635[2]
  return i634
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i636 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i637 = data
  var i639 = i637[0]
  var i638 = []
  for(var i = 0; i < i639.length; i += 2) {
  request.r(i639[i + 0], i639[i + 1], 2, i638, '')
  }
  i636.atlasAssets = i638
  i636.scale = i637[1]
  request.r(i637[2], i637[3], 0, i636, 'skeletonJSON')
  i636.isUpgradingBlendModeMaterials = !!i637[4]
  i636.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i637[5], i636.blendModeMaterials)
  var i641 = i637[6]
  var i640 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i641.length; i += 2) {
  request.r(i641[i + 0], i641[i + 1], 1, i640, '')
  }
  i636.skeletonDataModifiers = i640
  var i643 = i637[7]
  var i642 = []
  for(var i = 0; i < i643.length; i += 1) {
    i642.push( i643[i + 0] );
  }
  i636.fromAnimation = i642
  var i645 = i637[8]
  var i644 = []
  for(var i = 0; i < i645.length; i += 1) {
    i644.push( i645[i + 0] );
  }
  i636.toAnimation = i644
  i636.duration = i637[9]
  i636.defaultMix = i637[10]
  request.r(i637[11], i637[12], 0, i636, 'controller')
  return i636
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i648 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i649 = data
  i648.applyAdditiveMaterial = !!i649[0]
  var i651 = i649[1]
  var i650 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i651.length; i += 1) {
    i650.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i651[i + 0]));
  }
  i648.additiveMaterials = i650
  var i653 = i649[2]
  var i652 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i653.length; i += 1) {
    i652.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i653[i + 0]));
  }
  i648.multiplyMaterials = i652
  var i655 = i649[3]
  var i654 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i655.length; i += 1) {
    i654.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i655[i + 0]));
  }
  i648.screenMaterials = i654
  i648.requiresBlendModeMaterials = !!i649[4]
  return i648
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i658 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i659 = data
  i658.pageName = i659[0]
  request.r(i659[1], i659[2], 0, i658, 'material')
  return i658
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i662 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i663 = data
  request.r(i663[0], i663[1], 0, i662, 'atlasFile')
  var i665 = i663[2]
  var i664 = []
  for(var i = 0; i < i665.length; i += 2) {
  request.r(i665[i + 0], i665[i + 1], 2, i664, '')
  }
  i662.materials = i664
  i662.textureLoadingMode = i663[3]
  request.r(i663[4], i663[5], 0, i662, 'onDemandTextureLoader')
  return i662
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i668 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i669 = data
  i668.useSafeMode = !!i669[0]
  i668.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i669[1], i668.safeModeOptions)
  i668.timeScale = i669[2]
  i668.unscaledTimeScale = i669[3]
  i668.useSmoothDeltaTime = !!i669[4]
  i668.maxSmoothUnscaledTime = i669[5]
  i668.rewindCallbackMode = i669[6]
  i668.showUnityEditorReport = !!i669[7]
  i668.logBehaviour = i669[8]
  i668.drawGizmos = !!i669[9]
  i668.defaultRecyclable = !!i669[10]
  i668.defaultAutoPlay = i669[11]
  i668.defaultUpdateType = i669[12]
  i668.defaultTimeScaleIndependent = !!i669[13]
  i668.defaultEaseType = i669[14]
  i668.defaultEaseOvershootOrAmplitude = i669[15]
  i668.defaultEasePeriod = i669[16]
  i668.defaultAutoKill = !!i669[17]
  i668.defaultLoopType = i669[18]
  i668.debugMode = !!i669[19]
  i668.debugStoreTargetId = !!i669[20]
  i668.showPreviewPanel = !!i669[21]
  i668.storeSettingsLocation = i669[22]
  i668.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i669[23], i668.modules)
  i668.createASMDEF = !!i669[24]
  i668.showPlayingTweens = !!i669[25]
  i668.showPausedTweens = !!i669[26]
  return i668
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i670 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i671 = data
  i670.logBehaviour = i671[0]
  i670.nestedTweenFailureBehaviour = i671[1]
  return i670
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i672 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i673 = data
  i672.showPanel = !!i673[0]
  i672.audioEnabled = !!i673[1]
  i672.physicsEnabled = !!i673[2]
  i672.physics2DEnabled = !!i673[3]
  i672.spriteEnabled = !!i673[4]
  i672.uiEnabled = !!i673[5]
  i672.textMeshProEnabled = !!i673[6]
  i672.tk2DEnabled = !!i673[7]
  i672.deAudioEnabled = !!i673[8]
  i672.deUnityExtendedEnabled = !!i673[9]
  i672.epoOutlineEnabled = !!i673[10]
  return i672
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i674 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i675 = data
  var i677 = i675[0]
  var i676 = []
  for(var i = 0; i < i677.length; i += 1) {
    i676.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i677[i + 0]) );
  }
  i674.files = i676
  i674.componentToPrefabIds = i675[1]
  return i674
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i680 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i681 = data
  i680.path = i681[0]
  request.r(i681[1], i681[2], 0, i680, 'unityObject')
  return i680
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i682 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i683 = data
  var i685 = i683[0]
  var i684 = []
  for(var i = 0; i < i685.length; i += 1) {
    i684.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i685[i + 0]) );
  }
  i682.scriptsExecutionOrder = i684
  var i687 = i683[1]
  var i686 = []
  for(var i = 0; i < i687.length; i += 1) {
    i686.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i687[i + 0]) );
  }
  i682.sortingLayers = i686
  var i689 = i683[2]
  var i688 = []
  for(var i = 0; i < i689.length; i += 1) {
    i688.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i689[i + 0]) );
  }
  i682.cullingLayers = i688
  i682.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i683[3], i682.timeSettings)
  i682.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i683[4], i682.physicsSettings)
  i682.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i683[5], i682.physics2DSettings)
  i682.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i683[6], i682.qualitySettings)
  i682.enableRealtimeShadows = !!i683[7]
  i682.enableAutoInstancing = !!i683[8]
  i682.enableStaticBatching = !!i683[9]
  i682.enableDynamicBatching = !!i683[10]
  i682.usePreservativeDynamicBatching = !!i683[11]
  i682.lightmapEncodingQuality = i683[12]
  i682.desiredColorSpace = i683[13]
  var i691 = i683[14]
  var i690 = []
  for(var i = 0; i < i691.length; i += 1) {
    i690.push( i691[i + 0] );
  }
  i682.allTags = i690
  return i682
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i694 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i695 = data
  i694.name = i695[0]
  i694.value = i695[1]
  return i694
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i698 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i699 = data
  i698.id = i699[0]
  i698.name = i699[1]
  i698.value = i699[2]
  return i698
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i702 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i703 = data
  i702.id = i703[0]
  i702.name = i703[1]
  return i702
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i704 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i705 = data
  i704.fixedDeltaTime = i705[0]
  i704.maximumDeltaTime = i705[1]
  i704.timeScale = i705[2]
  i704.maximumParticleTimestep = i705[3]
  return i704
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i706 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i707 = data
  i706.gravity = new pc.Vec3( i707[0], i707[1], i707[2] )
  i706.defaultSolverIterations = i707[3]
  i706.bounceThreshold = i707[4]
  i706.autoSyncTransforms = !!i707[5]
  i706.autoSimulation = !!i707[6]
  var i709 = i707[7]
  var i708 = []
  for(var i = 0; i < i709.length; i += 1) {
    i708.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i709[i + 0]) );
  }
  i706.collisionMatrix = i708
  return i706
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i712 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i713 = data
  i712.enabled = !!i713[0]
  i712.layerId = i713[1]
  i712.otherLayerId = i713[2]
  return i712
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i714 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i715 = data
  request.r(i715[0], i715[1], 0, i714, 'material')
  i714.gravity = new pc.Vec2( i715[2], i715[3] )
  i714.positionIterations = i715[4]
  i714.velocityIterations = i715[5]
  i714.velocityThreshold = i715[6]
  i714.maxLinearCorrection = i715[7]
  i714.maxAngularCorrection = i715[8]
  i714.maxTranslationSpeed = i715[9]
  i714.maxRotationSpeed = i715[10]
  i714.baumgarteScale = i715[11]
  i714.baumgarteTOIScale = i715[12]
  i714.timeToSleep = i715[13]
  i714.linearSleepTolerance = i715[14]
  i714.angularSleepTolerance = i715[15]
  i714.defaultContactOffset = i715[16]
  i714.autoSimulation = !!i715[17]
  i714.queriesHitTriggers = !!i715[18]
  i714.queriesStartInColliders = !!i715[19]
  i714.callbacksOnDisable = !!i715[20]
  i714.reuseCollisionCallbacks = !!i715[21]
  i714.autoSyncTransforms = !!i715[22]
  var i717 = i715[23]
  var i716 = []
  for(var i = 0; i < i717.length; i += 1) {
    i716.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i717[i + 0]) );
  }
  i714.collisionMatrix = i716
  return i714
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i720 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i721 = data
  i720.enabled = !!i721[0]
  i720.layerId = i721[1]
  i720.otherLayerId = i721[2]
  return i720
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i722 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i723 = data
  var i725 = i723[0]
  var i724 = []
  for(var i = 0; i < i725.length; i += 1) {
    i724.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i725[i + 0]) );
  }
  i722.qualityLevels = i724
  var i727 = i723[1]
  var i726 = []
  for(var i = 0; i < i727.length; i += 1) {
    i726.push( i727[i + 0] );
  }
  i722.names = i726
  i722.shadows = i723[2]
  i722.anisotropicFiltering = i723[3]
  i722.antiAliasing = i723[4]
  i722.lodBias = i723[5]
  i722.shadowCascades = i723[6]
  i722.shadowDistance = i723[7]
  i722.shadowmaskMode = i723[8]
  i722.shadowProjection = i723[9]
  i722.shadowResolution = i723[10]
  i722.softParticles = !!i723[11]
  i722.softVegetation = !!i723[12]
  i722.activeColorSpace = i723[13]
  i722.desiredColorSpace = i723[14]
  i722.masterTextureLimit = i723[15]
  i722.maxQueuedFrames = i723[16]
  i722.particleRaycastBudget = i723[17]
  i722.pixelLightCount = i723[18]
  i722.realtimeReflectionProbes = !!i723[19]
  i722.shadowCascade2Split = i723[20]
  i722.shadowCascade4Split = new pc.Vec3( i723[21], i723[22], i723[23] )
  i722.streamingMipmapsActive = !!i723[24]
  i722.vSyncCount = i723[25]
  i722.asyncUploadBufferSize = i723[26]
  i722.asyncUploadTimeSlice = i723[27]
  i722.billboardsFaceCameraPosition = !!i723[28]
  i722.shadowNearPlaneOffset = i723[29]
  i722.streamingMipmapsMemoryBudget = i723[30]
  i722.maximumLODLevel = i723[31]
  i722.streamingMipmapsAddAllCameras = !!i723[32]
  i722.streamingMipmapsMaxLevelReduction = i723[33]
  i722.streamingMipmapsRenderersPerFrame = i723[34]
  i722.resolutionScalingFixedDPIFactor = i723[35]
  i722.streamingMipmapsMaxFileIORequests = i723[36]
  i722.currentQualityLevel = i723[37]
  return i722
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i730 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i731 = data
  request.r(i731[0], i731[1], 0, i730, 'm_ObjectArgument')
  i730.m_ObjectArgumentAssemblyTypeName = i731[2]
  i730.m_IntArgument = i731[3]
  i730.m_FloatArgument = i731[4]
  i730.m_StringArgument = i731[5]
  i730.m_BoolArgument = !!i731[6]
  return i730
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"37":[38],"39":[38],"40":[38],"41":[38],"42":[38],"43":[38],"44":[45],"46":[2],"47":[48],"49":[48],"50":[48],"51":[48],"52":[48],"53":[48],"54":[55],"56":[55],"57":[55],"58":[55],"59":[55],"60":[55],"61":[55],"62":[55],"63":[55],"64":[55],"65":[55],"66":[55],"67":[55],"68":[2],"69":[70],"71":[72],"73":[72],"8":[7],"74":[21],"75":[7],"76":[77],"78":[7],"79":[11,7],"80":[70],"21":[11,7],"81":[82,70],"83":[70,84],"85":[70],"86":[48],"87":[55],"88":[77],"89":[90],"91":[92],"93":[2],"94":[95],"96":[7],"97":[11,7],"98":[70],"99":[11,7],"100":[7],"101":[7],"102":[70,7],"103":[7,11],"104":[105],"106":[105],"107":[105],"108":[7],"109":[7],"10":[8],"12":[11,7],"110":[7],"9":[8],"111":[7],"112":[7],"113":[7],"114":[7],"115":[7],"116":[7],"117":[7],"17":[7],"118":[7],"28":[11,7],"119":[7],"120":[7],"121":[7],"16":[7],"13":[11,7],"122":[7],"123":[5],"124":[5],"6":[5],"125":[5],"126":[2],"127":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","UnityEngine.MonoBehaviour","Level96Gameplay","GameController","Spine.Unity.SkeletonGraphic","UnityEngine.AudioSource","UnityEngine.AudioClip","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","UnityEngine.UI.Button","DG.Tweening.DOTweenAnimation","UnityEngine.UI.RawImage","LunaController","LayoutController","UnityEngine.GameObject","AudioController","UnityEngine.Transform","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Level93Scratch","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonSubmeshGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.SkeletonRenderer","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "12/07/2026 07:21:44";

Deserializers.lunaDaysRunning = "0.1";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_TamNTM_BM_V31_NgocBTU";

Deserializers.lunaAppID = "34530";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1924";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4962";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, physics2d, prefabs, mecanim-wasm";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "Android";

Deserializers.applicationIdentifier = "com.DefaultCompany.BMTP_Luna";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "c7009fd0-d663-4835-8007-f2bb03a1573d";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"],["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

