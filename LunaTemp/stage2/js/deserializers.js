var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i430 = root || request.c( 'UnityEngine.JointSpring' )
  var i431 = data
  i430.spring = i431[0]
  i430.damper = i431[1]
  i430.targetPosition = i431[2]
  return i430
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i432 = root || request.c( 'UnityEngine.JointMotor' )
  var i433 = data
  i432.m_TargetVelocity = i433[0]
  i432.m_Force = i433[1]
  i432.m_FreeSpin = i433[2]
  return i432
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i434 = root || request.c( 'UnityEngine.JointLimits' )
  var i435 = data
  i434.m_Min = i435[0]
  i434.m_Max = i435[1]
  i434.m_Bounciness = i435[2]
  i434.m_BounceMinVelocity = i435[3]
  i434.m_ContactDistance = i435[4]
  i434.minBounce = i435[5]
  i434.maxBounce = i435[6]
  return i434
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i436 = root || request.c( 'UnityEngine.JointDrive' )
  var i437 = data
  i436.m_PositionSpring = i437[0]
  i436.m_PositionDamper = i437[1]
  i436.m_MaximumForce = i437[2]
  i436.m_UseAcceleration = i437[3]
  return i436
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i438 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i439 = data
  i438.m_Spring = i439[0]
  i438.m_Damper = i439[1]
  return i438
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i440 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i441 = data
  i440.m_Limit = i441[0]
  i440.m_Bounciness = i441[1]
  i440.m_ContactDistance = i441[2]
  return i440
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i442 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i443 = data
  i442.m_ExtremumSlip = i443[0]
  i442.m_ExtremumValue = i443[1]
  i442.m_AsymptoteSlip = i443[2]
  i442.m_AsymptoteValue = i443[3]
  i442.m_Stiffness = i443[4]
  return i442
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i444 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i445 = data
  i444.m_LowerAngle = i445[0]
  i444.m_UpperAngle = i445[1]
  return i444
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i446 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i447 = data
  i446.m_MotorSpeed = i447[0]
  i446.m_MaximumMotorTorque = i447[1]
  return i446
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i448 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i449 = data
  i448.m_DampingRatio = i449[0]
  i448.m_Frequency = i449[1]
  i448.m_Angle = i449[2]
  return i448
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i450 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i451 = data
  i450.m_LowerTranslation = i451[0]
  i450.m_UpperTranslation = i451[1]
  return i450
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i453 = data
  i452.name = i453[0]
  i452.width = i453[1]
  i452.height = i453[2]
  i452.mipmapCount = i453[3]
  i452.anisoLevel = i453[4]
  i452.filterMode = i453[5]
  i452.hdr = !!i453[6]
  i452.format = i453[7]
  i452.wrapMode = i453[8]
  i452.alphaIsTransparency = !!i453[9]
  i452.alphaSource = i453[10]
  i452.graphicsFormat = i453[11]
  i452.sRGBTexture = !!i453[12]
  i452.desiredColorSpace = i453[13]
  i452.wrapU = i453[14]
  i452.wrapV = i453[15]
  return i452
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i454 = root || new pc.UnityMaterial()
  var i455 = data
  i454.name = i455[0]
  request.r(i455[1], i455[2], 0, i454, 'shader')
  i454.renderQueue = i455[3]
  i454.enableInstancing = !!i455[4]
  var i457 = i455[5]
  var i456 = []
  for(var i = 0; i < i457.length; i += 1) {
    i456.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i457[i + 0]) );
  }
  i454.floatParameters = i456
  var i459 = i455[6]
  var i458 = []
  for(var i = 0; i < i459.length; i += 1) {
    i458.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i459[i + 0]) );
  }
  i454.colorParameters = i458
  var i461 = i455[7]
  var i460 = []
  for(var i = 0; i < i461.length; i += 1) {
    i460.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i461[i + 0]) );
  }
  i454.vectorParameters = i460
  var i463 = i455[8]
  var i462 = []
  for(var i = 0; i < i463.length; i += 1) {
    i462.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i463[i + 0]) );
  }
  i454.textureParameters = i462
  var i465 = i455[9]
  var i464 = []
  for(var i = 0; i < i465.length; i += 1) {
    i464.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i465[i + 0]) );
  }
  i454.materialFlags = i464
  return i454
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i468 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i469 = data
  i468.name = i469[0]
  i468.value = i469[1]
  return i468
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i472 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i473 = data
  i472.name = i473[0]
  i472.value = new pc.Color(i473[1], i473[2], i473[3], i473[4])
  return i472
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i476 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i477 = data
  i476.name = i477[0]
  i476.value = new pc.Vec4( i477[1], i477[2], i477[3], i477[4] )
  return i476
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i480 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i481 = data
  i480.name = i481[0]
  request.r(i481[1], i481[2], 0, i480, 'value')
  return i480
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i484 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i485 = data
  i484.name = i485[0]
  i484.enabled = !!i485[1]
  return i484
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i486 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i487 = data
  i486.name = i487[0]
  i486.index = i487[1]
  i486.startup = !!i487[2]
  return i486
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i488 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i489 = data
  i488.aspect = i489[0]
  i488.orthographic = !!i489[1]
  i488.orthographicSize = i489[2]
  i488.backgroundColor = new pc.Color(i489[3], i489[4], i489[5], i489[6])
  i488.nearClipPlane = i489[7]
  i488.farClipPlane = i489[8]
  i488.fieldOfView = i489[9]
  i488.depth = i489[10]
  i488.clearFlags = i489[11]
  i488.cullingMask = i489[12]
  i488.rect = i489[13]
  request.r(i489[14], i489[15], 0, i488, 'targetTexture')
  i488.usePhysicalProperties = !!i489[16]
  i488.focalLength = i489[17]
  i488.sensorSize = new pc.Vec2( i489[18], i489[19] )
  i488.lensShift = new pc.Vec2( i489[20], i489[21] )
  i488.gateFit = i489[22]
  i488.commandBufferCount = i489[23]
  i488.cameraType = i489[24]
  i488.enabled = !!i489[25]
  return i488
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i490 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i491 = data
  i490.name = i491[0]
  i490.tagId = i491[1]
  i490.enabled = !!i491[2]
  i490.isStatic = !!i491[3]
  i490.layer = i491[4]
  return i490
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i492 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i493 = data
  request.r(i493[0], i493[1], 0, i492, 'm_FirstSelected')
  i492.m_sendNavigationEvents = !!i493[2]
  i492.m_DragThreshold = i493[3]
  return i492
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i494 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i495 = data
  i494.m_HorizontalAxis = i495[0]
  i494.m_VerticalAxis = i495[1]
  i494.m_SubmitButton = i495[2]
  i494.m_CancelButton = i495[3]
  i494.m_InputActionsPerSecond = i495[4]
  i494.m_RepeatDelay = i495[5]
  i494.m_ForceModuleActive = !!i495[6]
  i494.m_SendPointerHoverToParent = !!i495[7]
  return i494
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i496 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i497 = data
  i496.pivot = new pc.Vec2( i497[0], i497[1] )
  i496.anchorMin = new pc.Vec2( i497[2], i497[3] )
  i496.anchorMax = new pc.Vec2( i497[4], i497[5] )
  i496.sizeDelta = new pc.Vec2( i497[6], i497[7] )
  i496.anchoredPosition3D = new pc.Vec3( i497[8], i497[9], i497[10] )
  i496.rotation = new pc.Quat(i497[11], i497[12], i497[13], i497[14])
  i496.scale = new pc.Vec3( i497[15], i497[16], i497[17] )
  return i496
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i498 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i499 = data
  i498.planeDistance = i499[0]
  i498.referencePixelsPerUnit = i499[1]
  i498.isFallbackOverlay = !!i499[2]
  i498.renderMode = i499[3]
  i498.renderOrder = i499[4]
  i498.sortingLayerName = i499[5]
  i498.sortingOrder = i499[6]
  i498.scaleFactor = i499[7]
  request.r(i499[8], i499[9], 0, i498, 'worldCamera')
  i498.overrideSorting = !!i499[10]
  i498.pixelPerfect = !!i499[11]
  i498.targetDisplay = i499[12]
  i498.overridePixelPerfect = !!i499[13]
  i498.enabled = !!i499[14]
  return i498
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i500 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i501 = data
  i500.m_UiScaleMode = i501[0]
  i500.m_ReferencePixelsPerUnit = i501[1]
  i500.m_ScaleFactor = i501[2]
  i500.m_ReferenceResolution = new pc.Vec2( i501[3], i501[4] )
  i500.m_ScreenMatchMode = i501[5]
  i500.m_MatchWidthOrHeight = i501[6]
  i500.m_PhysicalUnit = i501[7]
  i500.m_FallbackScreenDPI = i501[8]
  i500.m_DefaultSpriteDPI = i501[9]
  i500.m_DynamicPixelsPerUnit = i501[10]
  i500.m_PresetInfoIsWorld = !!i501[11]
  return i500
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i502 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i503 = data
  i502.m_IgnoreReversedGraphics = !!i503[0]
  i502.m_BlockingObjects = i503[1]
  i502.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i503[2] )
  return i502
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i504 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i505 = data
  i504.cullTransparentMesh = !!i505[0]
  return i504
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i506 = root || request.c( 'UnityEngine.UI.Image' )
  var i507 = data
  request.r(i507[0], i507[1], 0, i506, 'm_Sprite')
  i506.m_Type = i507[2]
  i506.m_PreserveAspect = !!i507[3]
  i506.m_FillCenter = !!i507[4]
  i506.m_FillMethod = i507[5]
  i506.m_FillAmount = i507[6]
  i506.m_FillClockwise = !!i507[7]
  i506.m_FillOrigin = i507[8]
  i506.m_UseSpriteMesh = !!i507[9]
  i506.m_PixelsPerUnitMultiplier = i507[10]
  request.r(i507[11], i507[12], 0, i506, 'm_Material')
  i506.m_Maskable = !!i507[13]
  i506.m_Color = new pc.Color(i507[14], i507[15], i507[16], i507[17])
  i506.m_RaycastTarget = !!i507[18]
  i506.m_RaycastPadding = new pc.Vec4( i507[19], i507[20], i507[21], i507[22] )
  return i506
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i508 = root || request.c( 'UnityEngine.UI.Text' )
  var i509 = data
  i508.m_FontData = request.d('UnityEngine.UI.FontData', i509[0], i508.m_FontData)
  i508.m_Text = i509[1]
  request.r(i509[2], i509[3], 0, i508, 'm_Material')
  i508.m_Maskable = !!i509[4]
  i508.m_Color = new pc.Color(i509[5], i509[6], i509[7], i509[8])
  i508.m_RaycastTarget = !!i509[9]
  i508.m_RaycastPadding = new pc.Vec4( i509[10], i509[11], i509[12], i509[13] )
  return i508
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i510 = root || request.c( 'UnityEngine.UI.FontData' )
  var i511 = data
  request.r(i511[0], i511[1], 0, i510, 'm_Font')
  i510.m_FontSize = i511[2]
  i510.m_FontStyle = i511[3]
  i510.m_BestFit = !!i511[4]
  i510.m_MinSize = i511[5]
  i510.m_MaxSize = i511[6]
  i510.m_Alignment = i511[7]
  i510.m_AlignByGeometry = !!i511[8]
  i510.m_RichText = !!i511[9]
  i510.m_HorizontalOverflow = i511[10]
  i510.m_VerticalOverflow = i511[11]
  i510.m_LineSpacing = i511[12]
  return i510
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i512 = root || request.c( 'UnityEngine.UI.Slider' )
  var i513 = data
  request.r(i513[0], i513[1], 0, i512, 'm_FillRect')
  request.r(i513[2], i513[3], 0, i512, 'm_HandleRect')
  i512.m_Direction = i513[4]
  i512.m_MinValue = i513[5]
  i512.m_MaxValue = i513[6]
  i512.m_WholeNumbers = !!i513[7]
  i512.m_Value = i513[8]
  i512.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i513[9], i512.m_OnValueChanged)
  i512.m_Navigation = request.d('UnityEngine.UI.Navigation', i513[10], i512.m_Navigation)
  i512.m_Transition = i513[11]
  i512.m_Colors = request.d('UnityEngine.UI.ColorBlock', i513[12], i512.m_Colors)
  i512.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i513[13], i512.m_SpriteState)
  i512.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i513[14], i512.m_AnimationTriggers)
  i512.m_Interactable = !!i513[15]
  request.r(i513[16], i513[17], 0, i512, 'm_TargetGraphic')
  return i512
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i514 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i515 = data
  i514.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i515[0], i514.m_PersistentCalls)
  return i514
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i516 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i517 = data
  var i519 = i517[0]
  var i518 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i519.length; i += 1) {
    i518.add(request.d('UnityEngine.Events.PersistentCall', i519[i + 0]));
  }
  i516.m_Calls = i518
  return i516
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i522 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i523 = data
  request.r(i523[0], i523[1], 0, i522, 'm_Target')
  i522.m_TargetAssemblyTypeName = i523[2]
  i522.m_MethodName = i523[3]
  i522.m_Mode = i523[4]
  i522.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i523[5], i522.m_Arguments)
  i522.m_CallState = i523[6]
  return i522
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i524 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i525 = data
  i524.m_Mode = i525[0]
  i524.m_WrapAround = !!i525[1]
  request.r(i525[2], i525[3], 0, i524, 'm_SelectOnUp')
  request.r(i525[4], i525[5], 0, i524, 'm_SelectOnDown')
  request.r(i525[6], i525[7], 0, i524, 'm_SelectOnLeft')
  request.r(i525[8], i525[9], 0, i524, 'm_SelectOnRight')
  return i524
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i526 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i527 = data
  i526.m_NormalColor = new pc.Color(i527[0], i527[1], i527[2], i527[3])
  i526.m_HighlightedColor = new pc.Color(i527[4], i527[5], i527[6], i527[7])
  i526.m_PressedColor = new pc.Color(i527[8], i527[9], i527[10], i527[11])
  i526.m_SelectedColor = new pc.Color(i527[12], i527[13], i527[14], i527[15])
  i526.m_DisabledColor = new pc.Color(i527[16], i527[17], i527[18], i527[19])
  i526.m_ColorMultiplier = i527[20]
  i526.m_FadeDuration = i527[21]
  return i526
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i528 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i529 = data
  request.r(i529[0], i529[1], 0, i528, 'm_HighlightedSprite')
  request.r(i529[2], i529[3], 0, i528, 'm_PressedSprite')
  request.r(i529[4], i529[5], 0, i528, 'm_SelectedSprite')
  request.r(i529[6], i529[7], 0, i528, 'm_DisabledSprite')
  return i528
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i530 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i531 = data
  i530.m_NormalTrigger = i531[0]
  i530.m_HighlightedTrigger = i531[1]
  i530.m_PressedTrigger = i531[2]
  i530.m_SelectedTrigger = i531[3]
  i530.m_DisabledTrigger = i531[4]
  return i530
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i532 = root || request.c( 'UnityEngine.UI.Mask' )
  var i533 = data
  i532.m_ShowMaskGraphic = !!i533[0]
  return i532
}

Deserializers["Level92Gameplay"] = function (request, data, root) {
  var i534 = root || request.c( 'Level92Gameplay' )
  var i535 = data
  request.r(i535[0], i535[1], 0, i534, 'game')
  var i537 = i535[2]
  var i536 = []
  for(var i = 0; i < i537.length; i += 1) {
    i536.push( request.d('Level92Gameplay+Layer', i537[i + 0]) );
  }
  i534.layers = i536
  var i539 = i535[3]
  var i538 = []
  for(var i = 0; i < i539.length; i += 1) {
    i538.push( request.d('Level92Gameplay+Move', i539[i + 0]) );
  }
  i534.moves = i538
  request.r(i535[4], i535[5], 0, i534, 'tutorialHand')
  request.r(i535[6], i535[7], 0, i534, 'completionSparkles')
  request.r(i535[8], i535[9], 0, i534, 'winSound')
  request.r(i535[10], i535[11], 0, i534, 'binLidSound')
  request.r(i535[12], i535[13], 0, i534, 'mosquitoPrickSound')
  request.r(i535[14], i535[15], 0, i534, 'mosquitoDrinkSound')
  request.r(i535[16], i535[17], 0, i534, 'dressThrowSound')
  request.r(i535[18], i535[19], 0, i534, 'boyRetchSound')
  request.r(i535[20], i535[21], 0, i534, 'doorKnockSound')
  request.r(i535[22], i535[23], 0, i534, 'laserScanSound')
  request.r(i535[24], i535[25], 0, i534, 'heartWowSound')
  request.r(i535[26], i535[27], 0, i534, 'dressBoomSound')
  request.r(i535[28], i535[29], 0, i534, 'doorOpenSound')
  request.r(i535[30], i535[31], 0, i534, 'ropeSnapSound')
  return i534
}

Deserializers["Level92Gameplay+Layer"] = function (request, data, root) {
  var i542 = root || request.c( 'Level92Gameplay+Layer' )
  var i543 = data
  request.r(i543[0], i543[1], 0, i542, 'graphic')
  var i545 = i543[2]
  var i544 = []
  for(var i = 0; i < i545.length; i += 1) {
    i544.push( i545[i + 0] );
  }
  i542.skins = i544
  return i542
}

Deserializers["Level92Gameplay+Move"] = function (request, data, root) {
  var i550 = root || request.c( 'Level92Gameplay+Move' )
  var i551 = data
  i550.name = i551[0]
  i550.source = UnityEngine.Rect.MinMaxRect(i551[1], i551[2], i551[3], i551[4])
  i550.target = UnityEngine.Rect.MinMaxRect(i551[5], i551[6], i551[7], i551[8])
  i550.excludedTarget = UnityEngine.Rect.MinMaxRect(i551[9], i551[10], i551[11], i551[12])
  i550.dragOffset = new pc.Vec2( i551[13], i551[14] )
  i550.returnDuration = i551[15]
  request.r(i551[16], i551[17], 0, i550, 'resting')
  request.r(i551[18], i551[19], 0, i550, 'dragSourceLayer')
  request.r(i551[20], i551[21], 0, i550, 'dragSkinLayer')
  i550.dragSkin = i551[22]
  request.r(i551[23], i551[24], 0, i550, 'held')
  i550.clip = i551[25]
  request.r(i551[26], i551[27], 0, i550, 'pickupSound')
  request.r(i551[28], i551[29], 0, i550, 'actionSound')
  i550.requires = i551[30]
  return i550
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i552 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i553 = data
  request.r(i553[0], i553[1], 0, i552, 'clip')
  request.r(i553[2], i553[3], 0, i552, 'outputAudioMixerGroup')
  i552.playOnAwake = !!i553[4]
  i552.loop = !!i553[5]
  i552.time = i553[6]
  i552.volume = i553[7]
  i552.pitch = i553[8]
  i552.enabled = !!i553[9]
  return i552
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i554 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i555 = data
  request.r(i555[0], i555[1], 0, i554, 'skeletonDataAsset')
  request.r(i555[2], i555[3], 0, i554, 'additiveMaterial')
  request.r(i555[4], i555[5], 0, i554, 'multiplyMaterial')
  request.r(i555[6], i555[7], 0, i554, 'screenMaterial')
  i554.forceAdditiveMaterial = !!i555[8]
  i554.initialSkinName = i555[9]
  i554.initialFlipX = !!i555[10]
  i554.initialFlipY = !!i555[11]
  i554.startingAnimation = i555[12]
  i554.startingLoop = !!i555[13]
  i554.timeScale = i555[14]
  i554.freeze = !!i555[15]
  i554.layoutScaleMode = i555[16]
  i554.updateWhenInvisible = i555[17]
  i554.allowMultipleCanvasRenderers = !!i555[18]
  var i557 = i555[19]
  var i556 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i557.length; i += 2) {
  request.r(i557[i + 0], i557[i + 1], 1, i556, '')
  }
  i554.canvasRenderers = i556
  i554.enableSeparatorSlots = !!i555[20]
  i554.updateSeparatorPartLocation = !!i555[21]
  i554.updateSeparatorPartScale = !!i555[22]
  i554.disableMeshAssignmentOnOverride = !!i555[23]
  i554.m_SkeletonColor = new pc.Color(i555[24], i555[25], i555[26], i555[27])
  i554.referenceSize = new pc.Vec2( i555[28], i555[29] )
  i554.pivotOffset = new pc.Vec2( i555[30], i555[31] )
  i554.referenceScale = i555[32]
  i554.layoutScale = i555[33]
  i554.rectTransformSize = new pc.Vec2( i555[34], i555[35] )
  i554.editReferenceRect = !!i555[36]
  var i559 = i555[37]
  var i558 = []
  for(var i = 0; i < i559.length; i += 1) {
    i558.push( i559[i + 0] );
  }
  i554.separatorSlotNames = i558
  var i561 = i555[38]
  var i560 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i561.length; i += 2) {
  request.r(i561[i + 0], i561[i + 1], 1, i560, '')
  }
  i554.separatorParts = i560
  i554.physicsPositionInheritanceFactor = new pc.Vec2( i555[39], i555[40] )
  i554.physicsRotationInheritanceFactor = i555[41]
  request.r(i555[42], i555[43], 0, i554, 'physicsMovementRelativeTo')
  i554.meshGenerator = request.d('Spine.Unity.MeshGenerator', i555[44], i554.meshGenerator)
  i554.updateTiming = i555[45]
  i554.unscaledTime = !!i555[46]
  request.r(i555[47], i555[48], 0, i554, 'm_Material')
  i554.m_Maskable = !!i555[49]
  i554.m_Color = new pc.Color(i555[50], i555[51], i555[52], i555[53])
  i554.m_RaycastTarget = !!i555[54]
  i554.m_RaycastPadding = new pc.Vec4( i555[55], i555[56], i555[57], i555[58] )
  return i554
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

Deserializers["Spine.Unity.SkeletonSubmeshGraphic"] = function (request, data, root) {
  var i570 = root || request.c( 'Spine.Unity.SkeletonSubmeshGraphic' )
  var i571 = data
  request.r(i571[0], i571[1], 0, i570, 'm_Material')
  i570.m_Maskable = !!i571[2]
  i570.m_Color = new pc.Color(i571[3], i571[4], i571[5], i571[6])
  i570.m_RaycastTarget = !!i571[7]
  i570.m_RaycastPadding = new pc.Vec4( i571[8], i571[9], i571[10], i571[11] )
  return i570
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i572 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i573 = data
  i572.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i573[0], i572.main)
  i572.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i573[1], i572.colorBySpeed)
  i572.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i573[2], i572.colorOverLifetime)
  i572.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i573[3], i572.emission)
  i572.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i573[4], i572.rotationBySpeed)
  i572.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i573[5], i572.rotationOverLifetime)
  i572.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i573[6], i572.shape)
  i572.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i573[7], i572.sizeBySpeed)
  i572.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i573[8], i572.sizeOverLifetime)
  i572.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i573[9], i572.textureSheetAnimation)
  i572.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i573[10], i572.velocityOverLifetime)
  i572.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i573[11], i572.noise)
  i572.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i573[12], i572.inheritVelocity)
  i572.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i573[13], i572.forceOverLifetime)
  i572.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i573[14], i572.limitVelocityOverLifetime)
  i572.useAutoRandomSeed = !!i573[15]
  i572.randomSeed = i573[16]
  return i572
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i574 = root || new pc.ParticleSystemMain()
  var i575 = data
  i574.duration = i575[0]
  i574.loop = !!i575[1]
  i574.prewarm = !!i575[2]
  i574.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i575[3], i574.startDelay)
  i574.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i575[4], i574.startLifetime)
  i574.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i575[5], i574.startSpeed)
  i574.startSize3D = !!i575[6]
  i574.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i575[7], i574.startSizeX)
  i574.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i575[8], i574.startSizeY)
  i574.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i575[9], i574.startSizeZ)
  i574.startRotation3D = !!i575[10]
  i574.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i575[11], i574.startRotationX)
  i574.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i575[12], i574.startRotationY)
  i574.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i575[13], i574.startRotationZ)
  i574.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i575[14], i574.startColor)
  i574.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i575[15], i574.gravityModifier)
  i574.simulationSpace = i575[16]
  request.r(i575[17], i575[18], 0, i574, 'customSimulationSpace')
  i574.simulationSpeed = i575[19]
  i574.useUnscaledTime = !!i575[20]
  i574.scalingMode = i575[21]
  i574.playOnAwake = !!i575[22]
  i574.maxParticles = i575[23]
  i574.emitterVelocityMode = i575[24]
  i574.stopAction = i575[25]
  return i574
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i576 = root || new pc.MinMaxCurve()
  var i577 = data
  i576.mode = i577[0]
  i576.curveMin = new pc.AnimationCurve( { keys_flow: i577[1] } )
  i576.curveMax = new pc.AnimationCurve( { keys_flow: i577[2] } )
  i576.curveMultiplier = i577[3]
  i576.constantMin = i577[4]
  i576.constantMax = i577[5]
  return i576
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i578 = root || new pc.MinMaxGradient()
  var i579 = data
  i578.mode = i579[0]
  i578.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i579[1], i578.gradientMin)
  i578.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i579[2], i578.gradientMax)
  i578.colorMin = new pc.Color(i579[3], i579[4], i579[5], i579[6])
  i578.colorMax = new pc.Color(i579[7], i579[8], i579[9], i579[10])
  return i578
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i580 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i581 = data
  i580.mode = i581[0]
  var i583 = i581[1]
  var i582 = []
  for(var i = 0; i < i583.length; i += 1) {
    i582.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i583[i + 0]) );
  }
  i580.colorKeys = i582
  var i585 = i581[2]
  var i584 = []
  for(var i = 0; i < i585.length; i += 1) {
    i584.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i585[i + 0]) );
  }
  i580.alphaKeys = i584
  return i580
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i586 = root || new pc.ParticleSystemColorBySpeed()
  var i587 = data
  i586.enabled = !!i587[0]
  i586.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i587[1], i586.color)
  i586.range = new pc.Vec2( i587[2], i587[3] )
  return i586
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i590 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i591 = data
  i590.color = new pc.Color(i591[0], i591[1], i591[2], i591[3])
  i590.time = i591[4]
  return i590
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i594 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i595 = data
  i594.alpha = i595[0]
  i594.time = i595[1]
  return i594
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i596 = root || new pc.ParticleSystemColorOverLifetime()
  var i597 = data
  i596.enabled = !!i597[0]
  i596.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i597[1], i596.color)
  return i596
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i598 = root || new pc.ParticleSystemEmitter()
  var i599 = data
  i598.enabled = !!i599[0]
  i598.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i599[1], i598.rateOverTime)
  i598.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i599[2], i598.rateOverDistance)
  var i601 = i599[3]
  var i600 = []
  for(var i = 0; i < i601.length; i += 1) {
    i600.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i601[i + 0]) );
  }
  i598.bursts = i600
  return i598
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i604 = root || new pc.ParticleSystemBurst()
  var i605 = data
  i604.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i605[0], i604.count)
  i604.cycleCount = i605[1]
  i604.minCount = i605[2]
  i604.maxCount = i605[3]
  i604.repeatInterval = i605[4]
  i604.time = i605[5]
  return i604
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i606 = root || new pc.ParticleSystemRotationBySpeed()
  var i607 = data
  i606.enabled = !!i607[0]
  i606.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i607[1], i606.x)
  i606.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i607[2], i606.y)
  i606.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i607[3], i606.z)
  i606.separateAxes = !!i607[4]
  i606.range = new pc.Vec2( i607[5], i607[6] )
  return i606
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i608 = root || new pc.ParticleSystemRotationOverLifetime()
  var i609 = data
  i608.enabled = !!i609[0]
  i608.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i609[1], i608.x)
  i608.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i609[2], i608.y)
  i608.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i609[3], i608.z)
  i608.separateAxes = !!i609[4]
  return i608
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i610 = root || new pc.ParticleSystemShape()
  var i611 = data
  i610.enabled = !!i611[0]
  i610.shapeType = i611[1]
  i610.randomDirectionAmount = i611[2]
  i610.sphericalDirectionAmount = i611[3]
  i610.randomPositionAmount = i611[4]
  i610.alignToDirection = !!i611[5]
  i610.radius = i611[6]
  i610.radiusMode = i611[7]
  i610.radiusSpread = i611[8]
  i610.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i611[9], i610.radiusSpeed)
  i610.radiusThickness = i611[10]
  i610.angle = i611[11]
  i610.length = i611[12]
  i610.boxThickness = new pc.Vec3( i611[13], i611[14], i611[15] )
  i610.meshShapeType = i611[16]
  request.r(i611[17], i611[18], 0, i610, 'mesh')
  request.r(i611[19], i611[20], 0, i610, 'meshRenderer')
  request.r(i611[21], i611[22], 0, i610, 'skinnedMeshRenderer')
  i610.useMeshMaterialIndex = !!i611[23]
  i610.meshMaterialIndex = i611[24]
  i610.useMeshColors = !!i611[25]
  i610.normalOffset = i611[26]
  i610.arc = i611[27]
  i610.arcMode = i611[28]
  i610.arcSpread = i611[29]
  i610.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i611[30], i610.arcSpeed)
  i610.donutRadius = i611[31]
  i610.position = new pc.Vec3( i611[32], i611[33], i611[34] )
  i610.rotation = new pc.Vec3( i611[35], i611[36], i611[37] )
  i610.scale = new pc.Vec3( i611[38], i611[39], i611[40] )
  return i610
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i612 = root || new pc.ParticleSystemSizeBySpeed()
  var i613 = data
  i612.enabled = !!i613[0]
  i612.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i613[1], i612.x)
  i612.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i613[2], i612.y)
  i612.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i613[3], i612.z)
  i612.separateAxes = !!i613[4]
  i612.range = new pc.Vec2( i613[5], i613[6] )
  return i612
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i614 = root || new pc.ParticleSystemSizeOverLifetime()
  var i615 = data
  i614.enabled = !!i615[0]
  i614.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i615[1], i614.x)
  i614.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i615[2], i614.y)
  i614.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i615[3], i614.z)
  i614.separateAxes = !!i615[4]
  return i614
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i616 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i617 = data
  i616.enabled = !!i617[0]
  i616.mode = i617[1]
  i616.animation = i617[2]
  i616.numTilesX = i617[3]
  i616.numTilesY = i617[4]
  i616.useRandomRow = !!i617[5]
  i616.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i617[6], i616.frameOverTime)
  i616.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i617[7], i616.startFrame)
  i616.cycleCount = i617[8]
  i616.rowIndex = i617[9]
  i616.flipU = i617[10]
  i616.flipV = i617[11]
  i616.spriteCount = i617[12]
  var i619 = i617[13]
  var i618 = []
  for(var i = 0; i < i619.length; i += 2) {
  request.r(i619[i + 0], i619[i + 1], 2, i618, '')
  }
  i616.sprites = i618
  return i616
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i622 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i623 = data
  i622.enabled = !!i623[0]
  i622.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i623[1], i622.x)
  i622.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i623[2], i622.y)
  i622.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i623[3], i622.z)
  i622.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i623[4], i622.radial)
  i622.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i623[5], i622.speedModifier)
  i622.space = i623[6]
  i622.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i623[7], i622.orbitalX)
  i622.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i623[8], i622.orbitalY)
  i622.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i623[9], i622.orbitalZ)
  i622.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i623[10], i622.orbitalOffsetX)
  i622.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i623[11], i622.orbitalOffsetY)
  i622.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i623[12], i622.orbitalOffsetZ)
  return i622
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i624 = root || new pc.ParticleSystemNoise()
  var i625 = data
  i624.enabled = !!i625[0]
  i624.separateAxes = !!i625[1]
  i624.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i625[2], i624.strengthX)
  i624.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i625[3], i624.strengthY)
  i624.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i625[4], i624.strengthZ)
  i624.frequency = i625[5]
  i624.damping = !!i625[6]
  i624.octaveCount = i625[7]
  i624.octaveMultiplier = i625[8]
  i624.octaveScale = i625[9]
  i624.quality = i625[10]
  i624.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i625[11], i624.scrollSpeed)
  i624.scrollSpeedMultiplier = i625[12]
  i624.remapEnabled = !!i625[13]
  i624.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i625[14], i624.remapX)
  i624.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i625[15], i624.remapY)
  i624.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i625[16], i624.remapZ)
  i624.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i625[17], i624.positionAmount)
  i624.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i625[18], i624.rotationAmount)
  i624.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i625[19], i624.sizeAmount)
  return i624
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i626 = root || new pc.ParticleSystemInheritVelocity()
  var i627 = data
  i626.enabled = !!i627[0]
  i626.mode = i627[1]
  i626.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i627[2], i626.curve)
  return i626
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i628 = root || new pc.ParticleSystemForceOverLifetime()
  var i629 = data
  i628.enabled = !!i629[0]
  i628.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i629[1], i628.x)
  i628.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i629[2], i628.y)
  i628.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i629[3], i628.z)
  i628.space = i629[4]
  i628.randomized = !!i629[5]
  return i628
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i630 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i631 = data
  i630.enabled = !!i631[0]
  i630.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i631[1], i630.limit)
  i630.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i631[2], i630.limitX)
  i630.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i631[3], i630.limitY)
  i630.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i631[4], i630.limitZ)
  i630.dampen = i631[5]
  i630.separateAxes = !!i631[6]
  i630.space = i631[7]
  i630.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i631[8], i630.drag)
  i630.multiplyDragByParticleSize = !!i631[9]
  i630.multiplyDragByParticleVelocity = !!i631[10]
  return i630
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i632 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i633 = data
  request.r(i633[0], i633[1], 0, i632, 'mesh')
  i632.meshCount = i633[2]
  i632.activeVertexStreamsCount = i633[3]
  i632.alignment = i633[4]
  i632.renderMode = i633[5]
  i632.sortMode = i633[6]
  i632.lengthScale = i633[7]
  i632.velocityScale = i633[8]
  i632.cameraVelocityScale = i633[9]
  i632.normalDirection = i633[10]
  i632.sortingFudge = i633[11]
  i632.minParticleSize = i633[12]
  i632.maxParticleSize = i633[13]
  i632.pivot = new pc.Vec3( i633[14], i633[15], i633[16] )
  request.r(i633[17], i633[18], 0, i632, 'trailMaterial')
  i632.applyActiveColorSpace = !!i633[19]
  i632.enabled = !!i633[20]
  request.r(i633[21], i633[22], 0, i632, 'sharedMaterial')
  var i635 = i633[23]
  var i634 = []
  for(var i = 0; i < i635.length; i += 2) {
  request.r(i635[i + 0], i635[i + 1], 2, i634, '')
  }
  i632.sharedMaterials = i634
  i632.receiveShadows = !!i633[24]
  i632.shadowCastingMode = i633[25]
  i632.sortingLayerID = i633[26]
  i632.sortingOrder = i633[27]
  i632.lightmapIndex = i633[28]
  i632.lightmapSceneIndex = i633[29]
  i632.lightmapScaleOffset = new pc.Vec4( i633[30], i633[31], i633[32], i633[33] )
  i632.lightProbeUsage = i633[34]
  i632.reflectionProbeUsage = i633[35]
  return i632
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i638 = root || request.c( 'UnityEngine.UI.Button' )
  var i639 = data
  i638.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i639[0], i638.m_OnClick)
  i638.m_Navigation = request.d('UnityEngine.UI.Navigation', i639[1], i638.m_Navigation)
  i638.m_Transition = i639[2]
  i638.m_Colors = request.d('UnityEngine.UI.ColorBlock', i639[3], i638.m_Colors)
  i638.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i639[4], i638.m_SpriteState)
  i638.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i639[5], i638.m_AnimationTriggers)
  i638.m_Interactable = !!i639[6]
  request.r(i639[7], i639[8], 0, i638, 'm_TargetGraphic')
  return i638
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i640 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i641 = data
  i640.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i641[0], i640.m_PersistentCalls)
  return i640
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i642 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i643 = data
  i642.targetIsSelf = !!i643[0]
  request.r(i643[1], i643[2], 0, i642, 'targetGO')
  i642.tweenTargetIsTargetGO = !!i643[3]
  i642.delay = i643[4]
  i642.duration = i643[5]
  i642.easeType = i643[6]
  i642.easeCurve = new pc.AnimationCurve( { keys_flow: i643[7] } )
  i642.loopType = i643[8]
  i642.loops = i643[9]
  i642.id = i643[10]
  i642.isRelative = !!i643[11]
  i642.isFrom = !!i643[12]
  i642.isIndependentUpdate = !!i643[13]
  i642.autoKill = !!i643[14]
  i642.autoGenerate = !!i643[15]
  i642.isActive = !!i643[16]
  i642.isValid = !!i643[17]
  request.r(i643[18], i643[19], 0, i642, 'target')
  i642.animationType = i643[20]
  i642.targetType = i643[21]
  i642.forcedTargetType = i643[22]
  i642.autoPlay = !!i643[23]
  i642.useTargetAsV3 = !!i643[24]
  i642.endValueFloat = i643[25]
  i642.endValueV3 = new pc.Vec3( i643[26], i643[27], i643[28] )
  i642.endValueV2 = new pc.Vec2( i643[29], i643[30] )
  i642.endValueColor = new pc.Color(i643[31], i643[32], i643[33], i643[34])
  i642.endValueString = i643[35]
  i642.endValueRect = UnityEngine.Rect.MinMaxRect(i643[36], i643[37], i643[38], i643[39])
  request.r(i643[40], i643[41], 0, i642, 'endValueTransform')
  i642.optionalBool0 = !!i643[42]
  i642.optionalBool1 = !!i643[43]
  i642.optionalFloat0 = i643[44]
  i642.optionalInt0 = i643[45]
  i642.optionalRotationMode = i643[46]
  i642.optionalScrambleMode = i643[47]
  i642.optionalShakeRandomnessMode = i643[48]
  i642.optionalString = i643[49]
  i642.updateType = i643[50]
  i642.isSpeedBased = !!i643[51]
  i642.hasOnStart = !!i643[52]
  i642.hasOnPlay = !!i643[53]
  i642.hasOnUpdate = !!i643[54]
  i642.hasOnStepComplete = !!i643[55]
  i642.hasOnComplete = !!i643[56]
  i642.hasOnTweenCreated = !!i643[57]
  i642.hasOnRewind = !!i643[58]
  i642.onStart = request.d('UnityEngine.Events.UnityEvent', i643[59], i642.onStart)
  i642.onPlay = request.d('UnityEngine.Events.UnityEvent', i643[60], i642.onPlay)
  i642.onUpdate = request.d('UnityEngine.Events.UnityEvent', i643[61], i642.onUpdate)
  i642.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i643[62], i642.onStepComplete)
  i642.onComplete = request.d('UnityEngine.Events.UnityEvent', i643[63], i642.onComplete)
  i642.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i643[64], i642.onTweenCreated)
  i642.onRewind = request.d('UnityEngine.Events.UnityEvent', i643[65], i642.onRewind)
  return i642
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i644 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i645 = data
  i644.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i645[0], i644.m_PersistentCalls)
  return i644
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i646 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i647 = data
  request.r(i647[0], i647[1], 0, i646, 'm_Texture')
  i646.m_UVRect = UnityEngine.Rect.MinMaxRect(i647[2], i647[3], i647[4], i647[5])
  request.r(i647[6], i647[7], 0, i646, 'm_Material')
  i646.m_Maskable = !!i647[8]
  i646.m_Color = new pc.Color(i647[9], i647[10], i647[11], i647[12])
  i646.m_RaycastTarget = !!i647[13]
  i646.m_RaycastPadding = new pc.Vec4( i647[14], i647[15], i647[16], i647[17] )
  return i646
}

Deserializers["LunaController"] = function (request, data, root) {
  var i648 = root || request.c( 'LunaController' )
  var i649 = data
  i648.TimePlay = i649[0]
  i648.CountPlay = i649[1]
  i648.BGColor = new pc.Color(i649[2], i649[3], i649[4], i649[5])
  i648.GameBGColor = new pc.Color(i649[6], i649[7], i649[8], i649[9])
  i648.LevelTextColor = new pc.Color(i649[10], i649[11], i649[12], i649[13])
  i648.TitleTextColor = new pc.Color(i649[14], i649[15], i649[16], i649[17])
  i648.SubBGColor = new pc.Color(i649[18], i649[19], i649[20], i649[21])
  request.r(i649[22], i649[23], 0, i648, 'Logo')
  i648.LogoScale = i649[24]
  var i651 = i649[25]
  var i650 = []
  for(var i = 0; i < i651.length; i += 2) {
  request.r(i651[i + 0], i651[i + 1], 2, i650, '')
  }
  i648.logoImages = i650
  request.r(i649[26], i649[27], 0, i648, 'time')
  request.r(i649[28], i649[29], 0, i648, 'BGImage')
  request.r(i649[30], i649[31], 0, i648, 'GameBGImage')
  request.r(i649[32], i649[33], 0, i648, 'levelText')
  request.r(i649[34], i649[35], 0, i648, 'titleText')
  request.r(i649[36], i649[37], 0, i648, 'subBG')
  request.r(i649[38], i649[39], 0, i648, 'endCard')
  var i653 = i649[40]
  var i652 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i653.length; i += 2) {
  request.r(i653[i + 0], i653[i + 1], 1, i652, '')
  }
  i648.CTA = i652
  i648.count = i649[41]
  i648.complete = !!i649[42]
  return i648
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i658 = root || request.c( 'LayoutController' )
  var i659 = data
  request.r(i659[0], i659[1], 0, i658, 'CTA')
  i658.hide = !!i659[2]
  return i658
}

Deserializers["AudioController"] = function (request, data, root) {
  var i660 = root || request.c( 'AudioController' )
  var i661 = data
  request.r(i661[0], i661[1], 0, i660, 'BGM')
  request.r(i661[2], i661[3], 0, i660, 'musicSource')
  request.r(i661[4], i661[5], 0, i660, 'SFXPool')
  return i660
}

Deserializers["GameController"] = function (request, data, root) {
  var i662 = root || request.c( 'GameController' )
  var i663 = data
  i662.OnEnd = request.d('System.Action', i663[0], i662.OnEnd)
  i662.OnComplete = request.d('System.Action', i663[1], i662.OnComplete)
  i662.OnRetry = request.d('System.Action', i663[2], i662.OnRetry)
  var i665 = i663[3]
  var i664 = new (System.Collections.Generic.List$1(Bridge.ns('AnimationController')))
  for(var i = 0; i < i665.length; i += 2) {
  request.r(i665[i + 0], i665[i + 1], 1, i664, '')
  }
  i662.skeletons = i664
  request.r(i663[4], i663[5], 0, i662, 'winScene')
  request.r(i663[6], i663[7], 0, i662, 'failScene')
  request.r(i663[8], i663[9], 0, i662, 'stepSound')
  i662.stepSoundVolume = i663[10]
  i662.complete = !!i663[11]
  i662.currentStep = i663[12]
  i662.maxStep = i663[13]
  request.r(i663[14], i663[15], 0, i662, 'normalStep')
  request.r(i663[16], i663[17], 0, i662, 'lastStep')
  request.r(i663[18], i663[19], 0, i662, 'currentStepText')
  request.r(i663[20], i663[21], 0, i662, 'maxStepText')
  request.r(i663[22], i663[23], 0, i662, 'slider')
  i662.DelayComplete = i663[24]
  i662.hideSubtitles = !!i663[25]
  i662.subTime = i663[26]
  i662.startSub = i663[27]
  var i667 = i663[28]
  var i666 = new (System.Collections.Generic.List$1(Bridge.ns('Sub')))
  for(var i = 0; i < i667.length; i += 1) {
    i666.add(request.d('Sub', i667[i + 0]));
  }
  i662.subs = i666
  request.r(i663[29], i663[30], 0, i662, 'sub')
  request.r(i663[31], i663[32], 0, i662, 'subText')
  return i662
}

Deserializers["System.Action"] = function (request, data, root) {
  var i668 = root || request.c( 'System.Action' )
  var i669 = data
  return i668
}

Deserializers["Sub"] = function (request, data, root) {
  var i674 = root || request.c( 'Sub' )
  var i675 = data
  request.r(i675[0], i675[1], 0, i674, 'Item')
  i674.Delay = i675[2]
  i674.SubText = i675[3]
  return i674
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i676 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i677 = data
  i676.ambientIntensity = i677[0]
  i676.reflectionIntensity = i677[1]
  i676.ambientMode = i677[2]
  i676.ambientLight = new pc.Color(i677[3], i677[4], i677[5], i677[6])
  i676.ambientSkyColor = new pc.Color(i677[7], i677[8], i677[9], i677[10])
  i676.ambientGroundColor = new pc.Color(i677[11], i677[12], i677[13], i677[14])
  i676.ambientEquatorColor = new pc.Color(i677[15], i677[16], i677[17], i677[18])
  i676.fogColor = new pc.Color(i677[19], i677[20], i677[21], i677[22])
  i676.fogEndDistance = i677[23]
  i676.fogStartDistance = i677[24]
  i676.fogDensity = i677[25]
  i676.fog = !!i677[26]
  request.r(i677[27], i677[28], 0, i676, 'skybox')
  i676.fogMode = i677[29]
  var i679 = i677[30]
  var i678 = []
  for(var i = 0; i < i679.length; i += 1) {
    i678.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i679[i + 0]) );
  }
  i676.lightmaps = i678
  i676.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i677[31], i676.lightProbes)
  i676.lightmapsMode = i677[32]
  i676.mixedBakeMode = i677[33]
  i676.environmentLightingMode = i677[34]
  i676.ambientProbe = new pc.SphericalHarmonicsL2(i677[35])
  request.r(i677[36], i677[37], 0, i676, 'customReflection')
  request.r(i677[38], i677[39], 0, i676, 'defaultReflection')
  i676.defaultReflectionMode = i677[40]
  i676.defaultReflectionResolution = i677[41]
  i676.sunLightObjectId = i677[42]
  i676.pixelLightCount = i677[43]
  i676.defaultReflectionHDR = !!i677[44]
  i676.hasLightDataAsset = !!i677[45]
  i676.hasManualGenerate = !!i677[46]
  return i676
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i682 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i683 = data
  request.r(i683[0], i683[1], 0, i682, 'lightmapColor')
  request.r(i683[2], i683[3], 0, i682, 'lightmapDirection')
  request.r(i683[4], i683[5], 0, i682, 'shadowMask')
  return i682
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i684 = root || new UnityEngine.LightProbes()
  var i685 = data
  return i684
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i692 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i693 = data
  var i695 = i693[0]
  var i694 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i695.length; i += 1) {
    i694.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i695[i + 0]));
  }
  i692.ShaderCompilationErrors = i694
  i692.name = i693[1]
  i692.guid = i693[2]
  var i697 = i693[3]
  var i696 = []
  for(var i = 0; i < i697.length; i += 1) {
    i696.push( i697[i + 0] );
  }
  i692.shaderDefinedKeywords = i696
  var i699 = i693[4]
  var i698 = []
  for(var i = 0; i < i699.length; i += 1) {
    i698.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i699[i + 0]) );
  }
  i692.passes = i698
  var i701 = i693[5]
  var i700 = []
  for(var i = 0; i < i701.length; i += 1) {
    i700.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i701[i + 0]) );
  }
  i692.usePasses = i700
  var i703 = i693[6]
  var i702 = []
  for(var i = 0; i < i703.length; i += 1) {
    i702.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i703[i + 0]) );
  }
  i692.defaultParameterValues = i702
  request.r(i693[7], i693[8], 0, i692, 'unityFallbackShader')
  i692.readDepth = !!i693[9]
  i692.hasDepthOnlyPass = !!i693[10]
  i692.isCreatedByShaderGraph = !!i693[11]
  i692.disableBatching = !!i693[12]
  i692.compiled = !!i693[13]
  return i692
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i706 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i707 = data
  i706.shaderName = i707[0]
  i706.errorMessage = i707[1]
  return i706
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i710 = root || new pc.UnityShaderPass()
  var i711 = data
  i710.id = i711[0]
  i710.subShaderIndex = i711[1]
  i710.name = i711[2]
  i710.passType = i711[3]
  i710.grabPassTextureName = i711[4]
  i710.usePass = !!i711[5]
  i710.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i711[6], i710.zTest)
  i710.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i711[7], i710.zWrite)
  i710.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i711[8], i710.culling)
  i710.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i711[9], i710.blending)
  i710.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i711[10], i710.alphaBlending)
  i710.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i711[11], i710.colorWriteMask)
  i710.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i711[12], i710.offsetUnits)
  i710.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i711[13], i710.offsetFactor)
  i710.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i711[14], i710.stencilRef)
  i710.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i711[15], i710.stencilReadMask)
  i710.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i711[16], i710.stencilWriteMask)
  i710.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i711[17], i710.stencilOp)
  i710.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i711[18], i710.stencilOpFront)
  i710.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i711[19], i710.stencilOpBack)
  var i713 = i711[20]
  var i712 = []
  for(var i = 0; i < i713.length; i += 1) {
    i712.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i713[i + 0]) );
  }
  i710.tags = i712
  var i715 = i711[21]
  var i714 = []
  for(var i = 0; i < i715.length; i += 1) {
    i714.push( i715[i + 0] );
  }
  i710.passDefinedKeywords = i714
  var i717 = i711[22]
  var i716 = []
  for(var i = 0; i < i717.length; i += 1) {
    i716.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i717[i + 0]) );
  }
  i710.passDefinedKeywordGroups = i716
  var i719 = i711[23]
  var i718 = []
  for(var i = 0; i < i719.length; i += 1) {
    i718.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i719[i + 0]) );
  }
  i710.variants = i718
  var i721 = i711[24]
  var i720 = []
  for(var i = 0; i < i721.length; i += 1) {
    i720.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i721[i + 0]) );
  }
  i710.excludedVariants = i720
  i710.hasDepthReader = !!i711[25]
  return i710
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i722 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i723 = data
  i722.val = i723[0]
  i722.name = i723[1]
  return i722
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i724 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i725 = data
  i724.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i725[0], i724.src)
  i724.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i725[1], i724.dst)
  i724.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i725[2], i724.op)
  return i724
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i726 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i727 = data
  i726.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i727[0], i726.pass)
  i726.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i727[1], i726.fail)
  i726.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i727[2], i726.zFail)
  i726.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i727[3], i726.comp)
  return i726
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i730 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i731 = data
  i730.name = i731[0]
  i730.value = i731[1]
  return i730
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i734 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i735 = data
  var i737 = i735[0]
  var i736 = []
  for(var i = 0; i < i737.length; i += 1) {
    i736.push( i737[i + 0] );
  }
  i734.keywords = i736
  i734.hasDiscard = !!i735[1]
  return i734
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i740 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i741 = data
  i740.passId = i741[0]
  i740.subShaderIndex = i741[1]
  var i743 = i741[2]
  var i742 = []
  for(var i = 0; i < i743.length; i += 1) {
    i742.push( i743[i + 0] );
  }
  i740.keywords = i742
  i740.vertexProgram = i741[3]
  i740.fragmentProgram = i741[4]
  i740.exportedForWebGl2 = !!i741[5]
  i740.readDepth = !!i741[6]
  return i740
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i746 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i747 = data
  request.r(i747[0], i747[1], 0, i746, 'shader')
  i746.pass = i747[2]
  return i746
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i750 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i751 = data
  i750.name = i751[0]
  i750.type = i751[1]
  i750.value = new pc.Vec4( i751[2], i751[3], i751[4], i751[5] )
  i750.textureValue = i751[6]
  i750.shaderPropertyFlag = i751[7]
  return i750
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i752 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i753 = data
  i752.name = i753[0]
  request.r(i753[1], i753[2], 0, i752, 'texture')
  i752.aabb = i753[3]
  i752.vertices = i753[4]
  i752.triangles = i753[5]
  i752.textureRect = UnityEngine.Rect.MinMaxRect(i753[6], i753[7], i753[8], i753[9])
  i752.packedRect = UnityEngine.Rect.MinMaxRect(i753[10], i753[11], i753[12], i753[13])
  i752.border = new pc.Vec4( i753[14], i753[15], i753[16], i753[17] )
  i752.transparency = i753[18]
  i752.bounds = i753[19]
  i752.pixelsPerUnit = i753[20]
  i752.textureWidth = i753[21]
  i752.textureHeight = i753[22]
  i752.nativeSize = new pc.Vec2( i753[23], i753[24] )
  i752.pivot = new pc.Vec2( i753[25], i753[26] )
  i752.textureRectOffset = new pc.Vec2( i753[27], i753[28] )
  return i752
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i754 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i755 = data
  i754.name = i755[0]
  return i754
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i756 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i757 = data
  i756.name = i757[0]
  i756.ascent = i757[1]
  i756.originalLineHeight = i757[2]
  i756.fontSize = i757[3]
  var i759 = i757[4]
  var i758 = []
  for(var i = 0; i < i759.length; i += 1) {
    i758.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i759[i + 0]) );
  }
  i756.characterInfo = i758
  request.r(i757[5], i757[6], 0, i756, 'texture')
  i756.originalFontSize = i757[7]
  return i756
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i762 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i763 = data
  i762.index = i763[0]
  i762.advance = i763[1]
  i762.bearing = i763[2]
  i762.glyphWidth = i763[3]
  i762.glyphHeight = i763[4]
  i762.minX = i763[5]
  i762.maxX = i763[6]
  i762.minY = i763[7]
  i762.maxY = i763[8]
  i762.uvBottomLeftX = i763[9]
  i762.uvBottomLeftY = i763[10]
  i762.uvBottomRightX = i763[11]
  i762.uvBottomRightY = i763[12]
  i762.uvTopLeftX = i763[13]
  i762.uvTopLeftY = i763[14]
  i762.uvTopRightX = i763[15]
  i762.uvTopRightY = i763[16]
  return i762
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i764 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i765 = data
  i764.name = i765[0]
  i764.bytes64 = i765[1]
  i764.data = i765[2]
  return i764
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i766 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i767 = data
  var i769 = i767[0]
  var i768 = []
  for(var i = 0; i < i769.length; i += 2) {
  request.r(i769[i + 0], i769[i + 1], 2, i768, '')
  }
  i766.atlasAssets = i768
  i766.scale = i767[1]
  request.r(i767[2], i767[3], 0, i766, 'skeletonJSON')
  i766.isUpgradingBlendModeMaterials = !!i767[4]
  i766.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i767[5], i766.blendModeMaterials)
  var i771 = i767[6]
  var i770 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i771.length; i += 2) {
  request.r(i771[i + 0], i771[i + 1], 1, i770, '')
  }
  i766.skeletonDataModifiers = i770
  var i773 = i767[7]
  var i772 = []
  for(var i = 0; i < i773.length; i += 1) {
    i772.push( i773[i + 0] );
  }
  i766.fromAnimation = i772
  var i775 = i767[8]
  var i774 = []
  for(var i = 0; i < i775.length; i += 1) {
    i774.push( i775[i + 0] );
  }
  i766.toAnimation = i774
  i766.duration = i767[9]
  i766.defaultMix = i767[10]
  request.r(i767[11], i767[12], 0, i766, 'controller')
  return i766
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i778 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i779 = data
  i778.applyAdditiveMaterial = !!i779[0]
  var i781 = i779[1]
  var i780 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i781.length; i += 1) {
    i780.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i781[i + 0]));
  }
  i778.additiveMaterials = i780
  var i783 = i779[2]
  var i782 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i783.length; i += 1) {
    i782.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i783[i + 0]));
  }
  i778.multiplyMaterials = i782
  var i785 = i779[3]
  var i784 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i785.length; i += 1) {
    i784.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i785[i + 0]));
  }
  i778.screenMaterials = i784
  i778.requiresBlendModeMaterials = !!i779[4]
  return i778
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i788 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i789 = data
  i788.pageName = i789[0]
  request.r(i789[1], i789[2], 0, i788, 'material')
  return i788
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i792 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i793 = data
  request.r(i793[0], i793[1], 0, i792, 'atlasFile')
  var i795 = i793[2]
  var i794 = []
  for(var i = 0; i < i795.length; i += 2) {
  request.r(i795[i + 0], i795[i + 1], 2, i794, '')
  }
  i792.materials = i794
  i792.textureLoadingMode = i793[3]
  request.r(i793[4], i793[5], 0, i792, 'onDemandTextureLoader')
  return i792
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i796 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i797 = data
  i796.useSafeMode = !!i797[0]
  i796.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i797[1], i796.safeModeOptions)
  i796.timeScale = i797[2]
  i796.unscaledTimeScale = i797[3]
  i796.useSmoothDeltaTime = !!i797[4]
  i796.maxSmoothUnscaledTime = i797[5]
  i796.rewindCallbackMode = i797[6]
  i796.showUnityEditorReport = !!i797[7]
  i796.logBehaviour = i797[8]
  i796.drawGizmos = !!i797[9]
  i796.defaultRecyclable = !!i797[10]
  i796.defaultAutoPlay = i797[11]
  i796.defaultUpdateType = i797[12]
  i796.defaultTimeScaleIndependent = !!i797[13]
  i796.defaultEaseType = i797[14]
  i796.defaultEaseOvershootOrAmplitude = i797[15]
  i796.defaultEasePeriod = i797[16]
  i796.defaultAutoKill = !!i797[17]
  i796.defaultLoopType = i797[18]
  i796.debugMode = !!i797[19]
  i796.debugStoreTargetId = !!i797[20]
  i796.showPreviewPanel = !!i797[21]
  i796.storeSettingsLocation = i797[22]
  i796.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i797[23], i796.modules)
  i796.createASMDEF = !!i797[24]
  i796.showPlayingTweens = !!i797[25]
  i796.showPausedTweens = !!i797[26]
  return i796
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i798 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i799 = data
  i798.logBehaviour = i799[0]
  i798.nestedTweenFailureBehaviour = i799[1]
  return i798
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i800 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i801 = data
  i800.showPanel = !!i801[0]
  i800.audioEnabled = !!i801[1]
  i800.physicsEnabled = !!i801[2]
  i800.physics2DEnabled = !!i801[3]
  i800.spriteEnabled = !!i801[4]
  i800.uiEnabled = !!i801[5]
  i800.textMeshProEnabled = !!i801[6]
  i800.tk2DEnabled = !!i801[7]
  i800.deAudioEnabled = !!i801[8]
  i800.deUnityExtendedEnabled = !!i801[9]
  i800.epoOutlineEnabled = !!i801[10]
  return i800
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i802 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i803 = data
  var i805 = i803[0]
  var i804 = []
  for(var i = 0; i < i805.length; i += 1) {
    i804.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i805[i + 0]) );
  }
  i802.files = i804
  i802.componentToPrefabIds = i803[1]
  return i802
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i808 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i809 = data
  i808.path = i809[0]
  request.r(i809[1], i809[2], 0, i808, 'unityObject')
  return i808
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i810 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i811 = data
  var i813 = i811[0]
  var i812 = []
  for(var i = 0; i < i813.length; i += 1) {
    i812.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i813[i + 0]) );
  }
  i810.scriptsExecutionOrder = i812
  var i815 = i811[1]
  var i814 = []
  for(var i = 0; i < i815.length; i += 1) {
    i814.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i815[i + 0]) );
  }
  i810.sortingLayers = i814
  var i817 = i811[2]
  var i816 = []
  for(var i = 0; i < i817.length; i += 1) {
    i816.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i817[i + 0]) );
  }
  i810.cullingLayers = i816
  i810.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i811[3], i810.timeSettings)
  i810.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i811[4], i810.physicsSettings)
  i810.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i811[5], i810.physics2DSettings)
  i810.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i811[6], i810.qualitySettings)
  i810.enableRealtimeShadows = !!i811[7]
  i810.enableAutoInstancing = !!i811[8]
  i810.enableStaticBatching = !!i811[9]
  i810.enableDynamicBatching = !!i811[10]
  i810.usePreservativeDynamicBatching = !!i811[11]
  i810.lightmapEncodingQuality = i811[12]
  i810.desiredColorSpace = i811[13]
  var i819 = i811[14]
  var i818 = []
  for(var i = 0; i < i819.length; i += 1) {
    i818.push( i819[i + 0] );
  }
  i810.allTags = i818
  return i810
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i822 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i823 = data
  i822.name = i823[0]
  i822.value = i823[1]
  return i822
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i826 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i827 = data
  i826.id = i827[0]
  i826.name = i827[1]
  i826.value = i827[2]
  return i826
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i830 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i831 = data
  i830.id = i831[0]
  i830.name = i831[1]
  return i830
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i832 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i833 = data
  i832.fixedDeltaTime = i833[0]
  i832.maximumDeltaTime = i833[1]
  i832.timeScale = i833[2]
  i832.maximumParticleTimestep = i833[3]
  return i832
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i834 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i835 = data
  i834.gravity = new pc.Vec3( i835[0], i835[1], i835[2] )
  i834.defaultSolverIterations = i835[3]
  i834.bounceThreshold = i835[4]
  i834.autoSyncTransforms = !!i835[5]
  i834.autoSimulation = !!i835[6]
  var i837 = i835[7]
  var i836 = []
  for(var i = 0; i < i837.length; i += 1) {
    i836.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i837[i + 0]) );
  }
  i834.collisionMatrix = i836
  return i834
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i840 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i841 = data
  i840.enabled = !!i841[0]
  i840.layerId = i841[1]
  i840.otherLayerId = i841[2]
  return i840
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i842 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i843 = data
  request.r(i843[0], i843[1], 0, i842, 'material')
  i842.gravity = new pc.Vec2( i843[2], i843[3] )
  i842.positionIterations = i843[4]
  i842.velocityIterations = i843[5]
  i842.velocityThreshold = i843[6]
  i842.maxLinearCorrection = i843[7]
  i842.maxAngularCorrection = i843[8]
  i842.maxTranslationSpeed = i843[9]
  i842.maxRotationSpeed = i843[10]
  i842.baumgarteScale = i843[11]
  i842.baumgarteTOIScale = i843[12]
  i842.timeToSleep = i843[13]
  i842.linearSleepTolerance = i843[14]
  i842.angularSleepTolerance = i843[15]
  i842.defaultContactOffset = i843[16]
  i842.autoSimulation = !!i843[17]
  i842.queriesHitTriggers = !!i843[18]
  i842.queriesStartInColliders = !!i843[19]
  i842.callbacksOnDisable = !!i843[20]
  i842.reuseCollisionCallbacks = !!i843[21]
  i842.autoSyncTransforms = !!i843[22]
  var i845 = i843[23]
  var i844 = []
  for(var i = 0; i < i845.length; i += 1) {
    i844.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i845[i + 0]) );
  }
  i842.collisionMatrix = i844
  return i842
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i848 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i849 = data
  i848.enabled = !!i849[0]
  i848.layerId = i849[1]
  i848.otherLayerId = i849[2]
  return i848
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i850 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i851 = data
  var i853 = i851[0]
  var i852 = []
  for(var i = 0; i < i853.length; i += 1) {
    i852.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i853[i + 0]) );
  }
  i850.qualityLevels = i852
  var i855 = i851[1]
  var i854 = []
  for(var i = 0; i < i855.length; i += 1) {
    i854.push( i855[i + 0] );
  }
  i850.names = i854
  i850.shadows = i851[2]
  i850.anisotropicFiltering = i851[3]
  i850.antiAliasing = i851[4]
  i850.lodBias = i851[5]
  i850.shadowCascades = i851[6]
  i850.shadowDistance = i851[7]
  i850.shadowmaskMode = i851[8]
  i850.shadowProjection = i851[9]
  i850.shadowResolution = i851[10]
  i850.softParticles = !!i851[11]
  i850.softVegetation = !!i851[12]
  i850.activeColorSpace = i851[13]
  i850.desiredColorSpace = i851[14]
  i850.masterTextureLimit = i851[15]
  i850.maxQueuedFrames = i851[16]
  i850.particleRaycastBudget = i851[17]
  i850.pixelLightCount = i851[18]
  i850.realtimeReflectionProbes = !!i851[19]
  i850.shadowCascade2Split = i851[20]
  i850.shadowCascade4Split = new pc.Vec3( i851[21], i851[22], i851[23] )
  i850.streamingMipmapsActive = !!i851[24]
  i850.vSyncCount = i851[25]
  i850.asyncUploadBufferSize = i851[26]
  i850.asyncUploadTimeSlice = i851[27]
  i850.billboardsFaceCameraPosition = !!i851[28]
  i850.shadowNearPlaneOffset = i851[29]
  i850.streamingMipmapsMemoryBudget = i851[30]
  i850.maximumLODLevel = i851[31]
  i850.streamingMipmapsAddAllCameras = !!i851[32]
  i850.streamingMipmapsMaxLevelReduction = i851[33]
  i850.streamingMipmapsRenderersPerFrame = i851[34]
  i850.resolutionScalingFixedDPIFactor = i851[35]
  i850.streamingMipmapsMaxFileIORequests = i851[36]
  i850.currentQualityLevel = i851[37]
  return i850
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i858 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i859 = data
  request.r(i859[0], i859[1], 0, i858, 'm_ObjectArgument')
  i858.m_ObjectArgumentAssemblyTypeName = i859[2]
  i858.m_IntArgument = i859[3]
  i858.m_FloatArgument = i859[4]
  i858.m_StringArgument = i859[5]
  i858.m_BoolArgument = !!i859[6]
  return i858
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"40":[41],"42":[41],"43":[41],"44":[41],"45":[41],"46":[41],"47":[48],"49":[2],"50":[51],"52":[51],"53":[51],"54":[51],"55":[51],"56":[51],"57":[58],"59":[58],"60":[58],"61":[58],"62":[58],"63":[58],"64":[58],"65":[58],"66":[58],"67":[58],"68":[58],"69":[58],"70":[58],"71":[2],"72":[73],"74":[75],"76":[75],"8":[7],"77":[21],"78":[7],"79":[80],"81":[7],"27":[11,7],"82":[73],"21":[11,7],"83":[84,73],"85":[73,86],"87":[73],"88":[51],"89":[58],"90":[80],"91":[92],"93":[94],"95":[2],"96":[97],"98":[7],"99":[11,7],"100":[73],"101":[11,7],"102":[7],"103":[7],"104":[73,7],"105":[7,11],"106":[107],"108":[107],"109":[107],"110":[7],"111":[7],"10":[8],"12":[11,7],"112":[7],"9":[8],"113":[7],"114":[7],"115":[7],"116":[7],"117":[7],"118":[7],"119":[7],"17":[7],"120":[7],"32":[11,7],"121":[7],"122":[7],"123":[7],"16":[7],"13":[11,7],"124":[7],"125":[5],"126":[5],"6":[5],"127":[5],"128":[2],"129":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","UnityEngine.MonoBehaviour","Level92Gameplay","GameController","Spine.Unity.SkeletonGraphic","UnityEngine.GameObject","UnityEngine.AudioClip","UnityEngine.AudioSource","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","Spine.Unity.SkeletonSubmeshGraphic","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","UnityEngine.UI.Button","DG.Tweening.DOTweenAnimation","UnityEngine.UI.RawImage","LunaController","LayoutController","AudioController","UnityEngine.Transform","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Level93Scratch","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.SkeletonRenderer","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "12/07/2026 10:38:35";

Deserializers.lunaDaysRunning = "1.6";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_TamNTM_BTNS_V08_NgocBTU";

Deserializers.lunaAppID = "43267";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1922";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4913";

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

Deserializers.buildID = "a6cc3472-205e-4772-b447-5602abde109f";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"],["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

