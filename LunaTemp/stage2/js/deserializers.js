var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i442 = root || request.c( 'UnityEngine.JointSpring' )
  var i443 = data
  i442.spring = i443[0]
  i442.damper = i443[1]
  i442.targetPosition = i443[2]
  return i442
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i444 = root || request.c( 'UnityEngine.JointMotor' )
  var i445 = data
  i444.m_TargetVelocity = i445[0]
  i444.m_Force = i445[1]
  i444.m_FreeSpin = i445[2]
  return i444
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i446 = root || request.c( 'UnityEngine.JointLimits' )
  var i447 = data
  i446.m_Min = i447[0]
  i446.m_Max = i447[1]
  i446.m_Bounciness = i447[2]
  i446.m_BounceMinVelocity = i447[3]
  i446.m_ContactDistance = i447[4]
  i446.minBounce = i447[5]
  i446.maxBounce = i447[6]
  return i446
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i448 = root || request.c( 'UnityEngine.JointDrive' )
  var i449 = data
  i448.m_PositionSpring = i449[0]
  i448.m_PositionDamper = i449[1]
  i448.m_MaximumForce = i449[2]
  i448.m_UseAcceleration = i449[3]
  return i448
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i450 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i451 = data
  i450.m_Spring = i451[0]
  i450.m_Damper = i451[1]
  return i450
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i452 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i453 = data
  i452.m_Limit = i453[0]
  i452.m_Bounciness = i453[1]
  i452.m_ContactDistance = i453[2]
  return i452
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i454 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i455 = data
  i454.m_ExtremumSlip = i455[0]
  i454.m_ExtremumValue = i455[1]
  i454.m_AsymptoteSlip = i455[2]
  i454.m_AsymptoteValue = i455[3]
  i454.m_Stiffness = i455[4]
  return i454
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i456 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i457 = data
  i456.m_LowerAngle = i457[0]
  i456.m_UpperAngle = i457[1]
  return i456
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i458 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i459 = data
  i458.m_MotorSpeed = i459[0]
  i458.m_MaximumMotorTorque = i459[1]
  return i458
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i460 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i461 = data
  i460.m_DampingRatio = i461[0]
  i460.m_Frequency = i461[1]
  i460.m_Angle = i461[2]
  return i460
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i462 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i463 = data
  i462.m_LowerTranslation = i463[0]
  i462.m_UpperTranslation = i463[1]
  return i462
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i464 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i465 = data
  i464.name = i465[0]
  i464.width = i465[1]
  i464.height = i465[2]
  i464.mipmapCount = i465[3]
  i464.anisoLevel = i465[4]
  i464.filterMode = i465[5]
  i464.hdr = !!i465[6]
  i464.format = i465[7]
  i464.wrapMode = i465[8]
  i464.alphaIsTransparency = !!i465[9]
  i464.alphaSource = i465[10]
  i464.graphicsFormat = i465[11]
  i464.sRGBTexture = !!i465[12]
  i464.desiredColorSpace = i465[13]
  i464.wrapU = i465[14]
  i464.wrapV = i465[15]
  return i464
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i466 = root || new pc.UnityMaterial()
  var i467 = data
  i466.name = i467[0]
  request.r(i467[1], i467[2], 0, i466, 'shader')
  i466.renderQueue = i467[3]
  i466.enableInstancing = !!i467[4]
  var i469 = i467[5]
  var i468 = []
  for(var i = 0; i < i469.length; i += 1) {
    i468.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i469[i + 0]) );
  }
  i466.floatParameters = i468
  var i471 = i467[6]
  var i470 = []
  for(var i = 0; i < i471.length; i += 1) {
    i470.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i471[i + 0]) );
  }
  i466.colorParameters = i470
  var i473 = i467[7]
  var i472 = []
  for(var i = 0; i < i473.length; i += 1) {
    i472.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i473[i + 0]) );
  }
  i466.vectorParameters = i472
  var i475 = i467[8]
  var i474 = []
  for(var i = 0; i < i475.length; i += 1) {
    i474.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i475[i + 0]) );
  }
  i466.textureParameters = i474
  var i477 = i467[9]
  var i476 = []
  for(var i = 0; i < i477.length; i += 1) {
    i476.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i477[i + 0]) );
  }
  i466.materialFlags = i476
  return i466
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i480 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i481 = data
  i480.name = i481[0]
  i480.value = i481[1]
  return i480
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i484 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i485 = data
  i484.name = i485[0]
  i484.value = new pc.Color(i485[1], i485[2], i485[3], i485[4])
  return i484
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i488 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i489 = data
  i488.name = i489[0]
  i488.value = new pc.Vec4( i489[1], i489[2], i489[3], i489[4] )
  return i488
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i492 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i493 = data
  i492.name = i493[0]
  request.r(i493[1], i493[2], 0, i492, 'value')
  return i492
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i496 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i497 = data
  i496.name = i497[0]
  i496.enabled = !!i497[1]
  return i496
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i498 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i499 = data
  i498.name = i499[0]
  i498.index = i499[1]
  i498.startup = !!i499[2]
  return i498
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i500 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i501 = data
  i500.aspect = i501[0]
  i500.orthographic = !!i501[1]
  i500.orthographicSize = i501[2]
  i500.backgroundColor = new pc.Color(i501[3], i501[4], i501[5], i501[6])
  i500.nearClipPlane = i501[7]
  i500.farClipPlane = i501[8]
  i500.fieldOfView = i501[9]
  i500.depth = i501[10]
  i500.clearFlags = i501[11]
  i500.cullingMask = i501[12]
  i500.rect = i501[13]
  request.r(i501[14], i501[15], 0, i500, 'targetTexture')
  i500.usePhysicalProperties = !!i501[16]
  i500.focalLength = i501[17]
  i500.sensorSize = new pc.Vec2( i501[18], i501[19] )
  i500.lensShift = new pc.Vec2( i501[20], i501[21] )
  i500.gateFit = i501[22]
  i500.commandBufferCount = i501[23]
  i500.cameraType = i501[24]
  i500.enabled = !!i501[25]
  return i500
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i502 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i503 = data
  i502.name = i503[0]
  i502.tagId = i503[1]
  i502.enabled = !!i503[2]
  i502.isStatic = !!i503[3]
  i502.layer = i503[4]
  return i502
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i504 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i505 = data
  request.r(i505[0], i505[1], 0, i504, 'm_FirstSelected')
  i504.m_sendNavigationEvents = !!i505[2]
  i504.m_DragThreshold = i505[3]
  return i504
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i506 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i507 = data
  i506.m_HorizontalAxis = i507[0]
  i506.m_VerticalAxis = i507[1]
  i506.m_SubmitButton = i507[2]
  i506.m_CancelButton = i507[3]
  i506.m_InputActionsPerSecond = i507[4]
  i506.m_RepeatDelay = i507[5]
  i506.m_ForceModuleActive = !!i507[6]
  i506.m_SendPointerHoverToParent = !!i507[7]
  return i506
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i508 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i509 = data
  i508.pivot = new pc.Vec2( i509[0], i509[1] )
  i508.anchorMin = new pc.Vec2( i509[2], i509[3] )
  i508.anchorMax = new pc.Vec2( i509[4], i509[5] )
  i508.sizeDelta = new pc.Vec2( i509[6], i509[7] )
  i508.anchoredPosition3D = new pc.Vec3( i509[8], i509[9], i509[10] )
  i508.rotation = new pc.Quat(i509[11], i509[12], i509[13], i509[14])
  i508.scale = new pc.Vec3( i509[15], i509[16], i509[17] )
  return i508
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i510 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i511 = data
  i510.planeDistance = i511[0]
  i510.referencePixelsPerUnit = i511[1]
  i510.isFallbackOverlay = !!i511[2]
  i510.renderMode = i511[3]
  i510.renderOrder = i511[4]
  i510.sortingLayerName = i511[5]
  i510.sortingOrder = i511[6]
  i510.scaleFactor = i511[7]
  request.r(i511[8], i511[9], 0, i510, 'worldCamera')
  i510.overrideSorting = !!i511[10]
  i510.pixelPerfect = !!i511[11]
  i510.targetDisplay = i511[12]
  i510.overridePixelPerfect = !!i511[13]
  i510.enabled = !!i511[14]
  return i510
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i512 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i513 = data
  i512.m_UiScaleMode = i513[0]
  i512.m_ReferencePixelsPerUnit = i513[1]
  i512.m_ScaleFactor = i513[2]
  i512.m_ReferenceResolution = new pc.Vec2( i513[3], i513[4] )
  i512.m_ScreenMatchMode = i513[5]
  i512.m_MatchWidthOrHeight = i513[6]
  i512.m_PhysicalUnit = i513[7]
  i512.m_FallbackScreenDPI = i513[8]
  i512.m_DefaultSpriteDPI = i513[9]
  i512.m_DynamicPixelsPerUnit = i513[10]
  i512.m_PresetInfoIsWorld = !!i513[11]
  return i512
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i514 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i515 = data
  i514.m_IgnoreReversedGraphics = !!i515[0]
  i514.m_BlockingObjects = i515[1]
  i514.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i515[2] )
  return i514
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i516 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i517 = data
  i516.cullTransparentMesh = !!i517[0]
  return i516
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i518 = root || request.c( 'UnityEngine.UI.Image' )
  var i519 = data
  request.r(i519[0], i519[1], 0, i518, 'm_Sprite')
  i518.m_Type = i519[2]
  i518.m_PreserveAspect = !!i519[3]
  i518.m_FillCenter = !!i519[4]
  i518.m_FillMethod = i519[5]
  i518.m_FillAmount = i519[6]
  i518.m_FillClockwise = !!i519[7]
  i518.m_FillOrigin = i519[8]
  i518.m_UseSpriteMesh = !!i519[9]
  i518.m_PixelsPerUnitMultiplier = i519[10]
  request.r(i519[11], i519[12], 0, i518, 'm_Material')
  i518.m_Maskable = !!i519[13]
  i518.m_Color = new pc.Color(i519[14], i519[15], i519[16], i519[17])
  i518.m_RaycastTarget = !!i519[18]
  i518.m_RaycastPadding = new pc.Vec4( i519[19], i519[20], i519[21], i519[22] )
  return i518
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i520 = root || request.c( 'UnityEngine.UI.Text' )
  var i521 = data
  i520.m_FontData = request.d('UnityEngine.UI.FontData', i521[0], i520.m_FontData)
  i520.m_Text = i521[1]
  request.r(i521[2], i521[3], 0, i520, 'm_Material')
  i520.m_Maskable = !!i521[4]
  i520.m_Color = new pc.Color(i521[5], i521[6], i521[7], i521[8])
  i520.m_RaycastTarget = !!i521[9]
  i520.m_RaycastPadding = new pc.Vec4( i521[10], i521[11], i521[12], i521[13] )
  return i520
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i522 = root || request.c( 'UnityEngine.UI.FontData' )
  var i523 = data
  request.r(i523[0], i523[1], 0, i522, 'm_Font')
  i522.m_FontSize = i523[2]
  i522.m_FontStyle = i523[3]
  i522.m_BestFit = !!i523[4]
  i522.m_MinSize = i523[5]
  i522.m_MaxSize = i523[6]
  i522.m_Alignment = i523[7]
  i522.m_AlignByGeometry = !!i523[8]
  i522.m_RichText = !!i523[9]
  i522.m_HorizontalOverflow = i523[10]
  i522.m_VerticalOverflow = i523[11]
  i522.m_LineSpacing = i523[12]
  return i522
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i524 = root || request.c( 'UnityEngine.UI.Slider' )
  var i525 = data
  request.r(i525[0], i525[1], 0, i524, 'm_FillRect')
  request.r(i525[2], i525[3], 0, i524, 'm_HandleRect')
  i524.m_Direction = i525[4]
  i524.m_MinValue = i525[5]
  i524.m_MaxValue = i525[6]
  i524.m_WholeNumbers = !!i525[7]
  i524.m_Value = i525[8]
  i524.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i525[9], i524.m_OnValueChanged)
  i524.m_Navigation = request.d('UnityEngine.UI.Navigation', i525[10], i524.m_Navigation)
  i524.m_Transition = i525[11]
  i524.m_Colors = request.d('UnityEngine.UI.ColorBlock', i525[12], i524.m_Colors)
  i524.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i525[13], i524.m_SpriteState)
  i524.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i525[14], i524.m_AnimationTriggers)
  i524.m_Interactable = !!i525[15]
  request.r(i525[16], i525[17], 0, i524, 'm_TargetGraphic')
  return i524
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i526 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i527 = data
  i526.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i527[0], i526.m_PersistentCalls)
  return i526
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i528 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i529 = data
  var i531 = i529[0]
  var i530 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i531.length; i += 1) {
    i530.add(request.d('UnityEngine.Events.PersistentCall', i531[i + 0]));
  }
  i528.m_Calls = i530
  return i528
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i534 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i535 = data
  request.r(i535[0], i535[1], 0, i534, 'm_Target')
  i534.m_TargetAssemblyTypeName = i535[2]
  i534.m_MethodName = i535[3]
  i534.m_Mode = i535[4]
  i534.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i535[5], i534.m_Arguments)
  i534.m_CallState = i535[6]
  return i534
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i536 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i537 = data
  i536.m_Mode = i537[0]
  i536.m_WrapAround = !!i537[1]
  request.r(i537[2], i537[3], 0, i536, 'm_SelectOnUp')
  request.r(i537[4], i537[5], 0, i536, 'm_SelectOnDown')
  request.r(i537[6], i537[7], 0, i536, 'm_SelectOnLeft')
  request.r(i537[8], i537[9], 0, i536, 'm_SelectOnRight')
  return i536
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i538 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i539 = data
  i538.m_NormalColor = new pc.Color(i539[0], i539[1], i539[2], i539[3])
  i538.m_HighlightedColor = new pc.Color(i539[4], i539[5], i539[6], i539[7])
  i538.m_PressedColor = new pc.Color(i539[8], i539[9], i539[10], i539[11])
  i538.m_SelectedColor = new pc.Color(i539[12], i539[13], i539[14], i539[15])
  i538.m_DisabledColor = new pc.Color(i539[16], i539[17], i539[18], i539[19])
  i538.m_ColorMultiplier = i539[20]
  i538.m_FadeDuration = i539[21]
  return i538
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i540 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i541 = data
  request.r(i541[0], i541[1], 0, i540, 'm_HighlightedSprite')
  request.r(i541[2], i541[3], 0, i540, 'm_PressedSprite')
  request.r(i541[4], i541[5], 0, i540, 'm_SelectedSprite')
  request.r(i541[6], i541[7], 0, i540, 'm_DisabledSprite')
  return i540
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i542 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i543 = data
  i542.m_NormalTrigger = i543[0]
  i542.m_HighlightedTrigger = i543[1]
  i542.m_PressedTrigger = i543[2]
  i542.m_SelectedTrigger = i543[3]
  i542.m_DisabledTrigger = i543[4]
  return i542
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i544 = root || request.c( 'UnityEngine.UI.Mask' )
  var i545 = data
  i544.m_ShowMaskGraphic = !!i545[0]
  return i544
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i546 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i547 = data
  request.r(i547[0], i547[1], 0, i546, 'skeletonDataAsset')
  request.r(i547[2], i547[3], 0, i546, 'additiveMaterial')
  request.r(i547[4], i547[5], 0, i546, 'multiplyMaterial')
  request.r(i547[6], i547[7], 0, i546, 'screenMaterial')
  i546.initialSkinName = i547[8]
  i546.initialFlipX = !!i547[9]
  i546.initialFlipY = !!i547[10]
  i546.startingAnimation = i547[11]
  i546.startingLoop = !!i547[12]
  i546.timeScale = i547[13]
  i546.freeze = !!i547[14]
  i546.layoutScaleMode = i547[15]
  i546.updateWhenInvisible = i547[16]
  i546.allowMultipleCanvasRenderers = !!i547[17]
  var i549 = i547[18]
  var i548 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i549.length; i += 2) {
  request.r(i549[i + 0], i549[i + 1], 1, i548, '')
  }
  i546.canvasRenderers = i548
  i546.enableSeparatorSlots = !!i547[19]
  i546.updateSeparatorPartLocation = !!i547[20]
  i546.updateSeparatorPartScale = !!i547[21]
  i546.disableMeshAssignmentOnOverride = !!i547[22]
  i546.referenceSize = new pc.Vec2( i547[23], i547[24] )
  i546.referenceScale = i547[25]
  i546.rectTransformSize = new pc.Vec2( i547[26], i547[27] )
  i546.editReferenceRect = !!i547[28]
  var i551 = i547[29]
  var i550 = []
  for(var i = 0; i < i551.length; i += 1) {
    i550.push( i551[i + 0] );
  }
  i546.separatorSlotNames = i550
  var i553 = i547[30]
  var i552 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i553.length; i += 2) {
  request.r(i553[i + 0], i553[i + 1], 1, i552, '')
  }
  i546.separatorParts = i552
  i546.meshGenerator = request.d('Spine.Unity.MeshGenerator', i547[31], i546.meshGenerator)
  i546.updateTiming = i547[32]
  i546.unscaledTime = !!i547[33]
  request.r(i547[34], i547[35], 0, i546, 'm_Material')
  i546.m_Maskable = !!i547[36]
  i546.m_Color = new pc.Color(i547[37], i547[38], i547[39], i547[40])
  i546.m_RaycastTarget = !!i547[41]
  i546.m_RaycastPadding = new pc.Vec4( i547[42], i547[43], i547[44], i547[45] )
  return i546
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i560 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i561 = data
  i560.settings = request.d('Spine.Unity.MeshGenerator+Settings', i561[0], i560.settings)
  return i560
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i562 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i563 = data
  i562.useClipping = !!i563[0]
  i562.zSpacing = i563[1]
  i562.pmaVertexColors = !!i563[2]
  i562.tintBlack = !!i563[3]
  i562.canvasGroupTintBlack = !!i563[4]
  i562.calculateTangents = !!i563[5]
  i562.addNormals = !!i563[6]
  i562.immutableTriangles = !!i563[7]
  return i562
}

Deserializers["Level114Item"] = function (request, data, root) {
  var i564 = root || request.c( 'Level114Item' )
  var i565 = data
  request.r(i565[0], i565[1], 0, i564, 'level')
  i564.item = i565[2]
  request.r(i565[3], i565[4], 0, i564, 'area')
  request.r(i565[5], i565[6], 0, i564, 'parentArea')
  request.r(i565[7], i565[8], 0, i564, 'dragLayer')
  request.r(i565[9], i565[10], 0, i564, 'glassesIcon')
  return i564
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i566 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i567 = data
  i566.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i567[0], i566.main)
  i566.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i567[1], i566.colorBySpeed)
  i566.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i567[2], i566.colorOverLifetime)
  i566.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i567[3], i566.emission)
  i566.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i567[4], i566.rotationBySpeed)
  i566.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i567[5], i566.rotationOverLifetime)
  i566.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i567[6], i566.shape)
  i566.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i567[7], i566.sizeBySpeed)
  i566.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i567[8], i566.sizeOverLifetime)
  i566.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i567[9], i566.textureSheetAnimation)
  i566.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i567[10], i566.velocityOverLifetime)
  i566.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i567[11], i566.noise)
  i566.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i567[12], i566.inheritVelocity)
  i566.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i567[13], i566.forceOverLifetime)
  i566.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i567[14], i566.limitVelocityOverLifetime)
  i566.useAutoRandomSeed = !!i567[15]
  i566.randomSeed = i567[16]
  return i566
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i568 = root || new pc.ParticleSystemMain()
  var i569 = data
  i568.duration = i569[0]
  i568.loop = !!i569[1]
  i568.prewarm = !!i569[2]
  i568.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i569[3], i568.startDelay)
  i568.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i569[4], i568.startLifetime)
  i568.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i569[5], i568.startSpeed)
  i568.startSize3D = !!i569[6]
  i568.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i569[7], i568.startSizeX)
  i568.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i569[8], i568.startSizeY)
  i568.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i569[9], i568.startSizeZ)
  i568.startRotation3D = !!i569[10]
  i568.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i569[11], i568.startRotationX)
  i568.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i569[12], i568.startRotationY)
  i568.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i569[13], i568.startRotationZ)
  i568.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i569[14], i568.startColor)
  i568.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i569[15], i568.gravityModifier)
  i568.simulationSpace = i569[16]
  request.r(i569[17], i569[18], 0, i568, 'customSimulationSpace')
  i568.simulationSpeed = i569[19]
  i568.useUnscaledTime = !!i569[20]
  i568.scalingMode = i569[21]
  i568.playOnAwake = !!i569[22]
  i568.maxParticles = i569[23]
  i568.emitterVelocityMode = i569[24]
  i568.stopAction = i569[25]
  return i568
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i570 = root || new pc.MinMaxCurve()
  var i571 = data
  i570.mode = i571[0]
  i570.curveMin = new pc.AnimationCurve( { keys_flow: i571[1] } )
  i570.curveMax = new pc.AnimationCurve( { keys_flow: i571[2] } )
  i570.curveMultiplier = i571[3]
  i570.constantMin = i571[4]
  i570.constantMax = i571[5]
  return i570
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i572 = root || new pc.MinMaxGradient()
  var i573 = data
  i572.mode = i573[0]
  i572.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i573[1], i572.gradientMin)
  i572.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i573[2], i572.gradientMax)
  i572.colorMin = new pc.Color(i573[3], i573[4], i573[5], i573[6])
  i572.colorMax = new pc.Color(i573[7], i573[8], i573[9], i573[10])
  return i572
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i574 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i575 = data
  i574.mode = i575[0]
  var i577 = i575[1]
  var i576 = []
  for(var i = 0; i < i577.length; i += 1) {
    i576.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i577[i + 0]) );
  }
  i574.colorKeys = i576
  var i579 = i575[2]
  var i578 = []
  for(var i = 0; i < i579.length; i += 1) {
    i578.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i579[i + 0]) );
  }
  i574.alphaKeys = i578
  return i574
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i580 = root || new pc.ParticleSystemColorBySpeed()
  var i581 = data
  i580.enabled = !!i581[0]
  i580.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i581[1], i580.color)
  i580.range = new pc.Vec2( i581[2], i581[3] )
  return i580
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i584 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i585 = data
  i584.color = new pc.Color(i585[0], i585[1], i585[2], i585[3])
  i584.time = i585[4]
  return i584
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i588 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i589 = data
  i588.alpha = i589[0]
  i588.time = i589[1]
  return i588
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i590 = root || new pc.ParticleSystemColorOverLifetime()
  var i591 = data
  i590.enabled = !!i591[0]
  i590.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i591[1], i590.color)
  return i590
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i592 = root || new pc.ParticleSystemEmitter()
  var i593 = data
  i592.enabled = !!i593[0]
  i592.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i593[1], i592.rateOverTime)
  i592.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i593[2], i592.rateOverDistance)
  var i595 = i593[3]
  var i594 = []
  for(var i = 0; i < i595.length; i += 1) {
    i594.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i595[i + 0]) );
  }
  i592.bursts = i594
  return i592
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i598 = root || new pc.ParticleSystemBurst()
  var i599 = data
  i598.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i599[0], i598.count)
  i598.cycleCount = i599[1]
  i598.minCount = i599[2]
  i598.maxCount = i599[3]
  i598.repeatInterval = i599[4]
  i598.time = i599[5]
  return i598
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i600 = root || new pc.ParticleSystemRotationBySpeed()
  var i601 = data
  i600.enabled = !!i601[0]
  i600.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i601[1], i600.x)
  i600.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i601[2], i600.y)
  i600.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i601[3], i600.z)
  i600.separateAxes = !!i601[4]
  i600.range = new pc.Vec2( i601[5], i601[6] )
  return i600
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i602 = root || new pc.ParticleSystemRotationOverLifetime()
  var i603 = data
  i602.enabled = !!i603[0]
  i602.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i603[1], i602.x)
  i602.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i603[2], i602.y)
  i602.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i603[3], i602.z)
  i602.separateAxes = !!i603[4]
  return i602
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i604 = root || new pc.ParticleSystemShape()
  var i605 = data
  i604.enabled = !!i605[0]
  i604.shapeType = i605[1]
  i604.randomDirectionAmount = i605[2]
  i604.sphericalDirectionAmount = i605[3]
  i604.randomPositionAmount = i605[4]
  i604.alignToDirection = !!i605[5]
  i604.radius = i605[6]
  i604.radiusMode = i605[7]
  i604.radiusSpread = i605[8]
  i604.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i605[9], i604.radiusSpeed)
  i604.radiusThickness = i605[10]
  i604.angle = i605[11]
  i604.length = i605[12]
  i604.boxThickness = new pc.Vec3( i605[13], i605[14], i605[15] )
  i604.meshShapeType = i605[16]
  request.r(i605[17], i605[18], 0, i604, 'mesh')
  request.r(i605[19], i605[20], 0, i604, 'meshRenderer')
  request.r(i605[21], i605[22], 0, i604, 'skinnedMeshRenderer')
  i604.useMeshMaterialIndex = !!i605[23]
  i604.meshMaterialIndex = i605[24]
  i604.useMeshColors = !!i605[25]
  i604.normalOffset = i605[26]
  i604.arc = i605[27]
  i604.arcMode = i605[28]
  i604.arcSpread = i605[29]
  i604.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i605[30], i604.arcSpeed)
  i604.donutRadius = i605[31]
  i604.position = new pc.Vec3( i605[32], i605[33], i605[34] )
  i604.rotation = new pc.Vec3( i605[35], i605[36], i605[37] )
  i604.scale = new pc.Vec3( i605[38], i605[39], i605[40] )
  return i604
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i606 = root || new pc.ParticleSystemSizeBySpeed()
  var i607 = data
  i606.enabled = !!i607[0]
  i606.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i607[1], i606.x)
  i606.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i607[2], i606.y)
  i606.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i607[3], i606.z)
  i606.separateAxes = !!i607[4]
  i606.range = new pc.Vec2( i607[5], i607[6] )
  return i606
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i608 = root || new pc.ParticleSystemSizeOverLifetime()
  var i609 = data
  i608.enabled = !!i609[0]
  i608.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i609[1], i608.x)
  i608.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i609[2], i608.y)
  i608.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i609[3], i608.z)
  i608.separateAxes = !!i609[4]
  return i608
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i610 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i611 = data
  i610.enabled = !!i611[0]
  i610.mode = i611[1]
  i610.animation = i611[2]
  i610.numTilesX = i611[3]
  i610.numTilesY = i611[4]
  i610.useRandomRow = !!i611[5]
  i610.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i611[6], i610.frameOverTime)
  i610.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i611[7], i610.startFrame)
  i610.cycleCount = i611[8]
  i610.rowIndex = i611[9]
  i610.flipU = i611[10]
  i610.flipV = i611[11]
  i610.spriteCount = i611[12]
  var i613 = i611[13]
  var i612 = []
  for(var i = 0; i < i613.length; i += 2) {
  request.r(i613[i + 0], i613[i + 1], 2, i612, '')
  }
  i610.sprites = i612
  return i610
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i616 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i617 = data
  i616.enabled = !!i617[0]
  i616.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i617[1], i616.x)
  i616.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i617[2], i616.y)
  i616.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i617[3], i616.z)
  i616.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i617[4], i616.radial)
  i616.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i617[5], i616.speedModifier)
  i616.space = i617[6]
  i616.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i617[7], i616.orbitalX)
  i616.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i617[8], i616.orbitalY)
  i616.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i617[9], i616.orbitalZ)
  i616.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i617[10], i616.orbitalOffsetX)
  i616.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i617[11], i616.orbitalOffsetY)
  i616.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i617[12], i616.orbitalOffsetZ)
  return i616
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i618 = root || new pc.ParticleSystemNoise()
  var i619 = data
  i618.enabled = !!i619[0]
  i618.separateAxes = !!i619[1]
  i618.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[2], i618.strengthX)
  i618.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[3], i618.strengthY)
  i618.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[4], i618.strengthZ)
  i618.frequency = i619[5]
  i618.damping = !!i619[6]
  i618.octaveCount = i619[7]
  i618.octaveMultiplier = i619[8]
  i618.octaveScale = i619[9]
  i618.quality = i619[10]
  i618.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[11], i618.scrollSpeed)
  i618.scrollSpeedMultiplier = i619[12]
  i618.remapEnabled = !!i619[13]
  i618.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[14], i618.remapX)
  i618.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[15], i618.remapY)
  i618.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[16], i618.remapZ)
  i618.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[17], i618.positionAmount)
  i618.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[18], i618.rotationAmount)
  i618.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[19], i618.sizeAmount)
  return i618
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i620 = root || new pc.ParticleSystemInheritVelocity()
  var i621 = data
  i620.enabled = !!i621[0]
  i620.mode = i621[1]
  i620.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i621[2], i620.curve)
  return i620
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i622 = root || new pc.ParticleSystemForceOverLifetime()
  var i623 = data
  i622.enabled = !!i623[0]
  i622.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i623[1], i622.x)
  i622.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i623[2], i622.y)
  i622.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i623[3], i622.z)
  i622.space = i623[4]
  i622.randomized = !!i623[5]
  return i622
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i624 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i625 = data
  i624.enabled = !!i625[0]
  i624.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i625[1], i624.limit)
  i624.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i625[2], i624.limitX)
  i624.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i625[3], i624.limitY)
  i624.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i625[4], i624.limitZ)
  i624.dampen = i625[5]
  i624.separateAxes = !!i625[6]
  i624.space = i625[7]
  i624.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i625[8], i624.drag)
  i624.multiplyDragByParticleSize = !!i625[9]
  i624.multiplyDragByParticleVelocity = !!i625[10]
  return i624
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i626 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i627 = data
  request.r(i627[0], i627[1], 0, i626, 'mesh')
  i626.meshCount = i627[2]
  i626.activeVertexStreamsCount = i627[3]
  i626.alignment = i627[4]
  i626.renderMode = i627[5]
  i626.sortMode = i627[6]
  i626.lengthScale = i627[7]
  i626.velocityScale = i627[8]
  i626.cameraVelocityScale = i627[9]
  i626.normalDirection = i627[10]
  i626.sortingFudge = i627[11]
  i626.minParticleSize = i627[12]
  i626.maxParticleSize = i627[13]
  i626.pivot = new pc.Vec3( i627[14], i627[15], i627[16] )
  request.r(i627[17], i627[18], 0, i626, 'trailMaterial')
  i626.applyActiveColorSpace = !!i627[19]
  i626.enabled = !!i627[20]
  request.r(i627[21], i627[22], 0, i626, 'sharedMaterial')
  var i629 = i627[23]
  var i628 = []
  for(var i = 0; i < i629.length; i += 2) {
  request.r(i629[i + 0], i629[i + 1], 2, i628, '')
  }
  i626.sharedMaterials = i628
  i626.receiveShadows = !!i627[24]
  i626.shadowCastingMode = i627[25]
  i626.sortingLayerID = i627[26]
  i626.sortingOrder = i627[27]
  i626.lightmapIndex = i627[28]
  i626.lightmapSceneIndex = i627[29]
  i626.lightmapScaleOffset = new pc.Vec4( i627[30], i627[31], i627[32], i627[33] )
  i626.lightProbeUsage = i627[34]
  i626.reflectionProbeUsage = i627[35]
  return i626
}

Deserializers["Spine.Unity.SkeletonSubmeshGraphic"] = function (request, data, root) {
  var i632 = root || request.c( 'Spine.Unity.SkeletonSubmeshGraphic' )
  var i633 = data
  request.r(i633[0], i633[1], 0, i632, 'm_Material')
  i632.m_Maskable = !!i633[2]
  i632.m_Color = new pc.Color(i633[3], i633[4], i633[5], i633[6])
  i632.m_RaycastTarget = !!i633[7]
  i632.m_RaycastPadding = new pc.Vec4( i633[8], i633[9], i633[10], i633[11] )
  return i632
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i634 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i635 = data
  i634.targetIsSelf = !!i635[0]
  request.r(i635[1], i635[2], 0, i634, 'targetGO')
  i634.tweenTargetIsTargetGO = !!i635[3]
  i634.delay = i635[4]
  i634.duration = i635[5]
  i634.easeType = i635[6]
  i634.easeCurve = new pc.AnimationCurve( { keys_flow: i635[7] } )
  i634.loopType = i635[8]
  i634.loops = i635[9]
  i634.id = i635[10]
  i634.isRelative = !!i635[11]
  i634.isFrom = !!i635[12]
  i634.isIndependentUpdate = !!i635[13]
  i634.autoKill = !!i635[14]
  i634.autoGenerate = !!i635[15]
  i634.isActive = !!i635[16]
  i634.isValid = !!i635[17]
  request.r(i635[18], i635[19], 0, i634, 'target')
  i634.animationType = i635[20]
  i634.targetType = i635[21]
  i634.forcedTargetType = i635[22]
  i634.autoPlay = !!i635[23]
  i634.useTargetAsV3 = !!i635[24]
  i634.endValueFloat = i635[25]
  i634.endValueV3 = new pc.Vec3( i635[26], i635[27], i635[28] )
  i634.endValueV2 = new pc.Vec2( i635[29], i635[30] )
  i634.endValueColor = new pc.Color(i635[31], i635[32], i635[33], i635[34])
  i634.endValueString = i635[35]
  i634.endValueRect = UnityEngine.Rect.MinMaxRect(i635[36], i635[37], i635[38], i635[39])
  request.r(i635[40], i635[41], 0, i634, 'endValueTransform')
  i634.optionalBool0 = !!i635[42]
  i634.optionalBool1 = !!i635[43]
  i634.optionalFloat0 = i635[44]
  i634.optionalInt0 = i635[45]
  i634.optionalRotationMode = i635[46]
  i634.optionalScrambleMode = i635[47]
  i634.optionalShakeRandomnessMode = i635[48]
  i634.optionalString = i635[49]
  i634.updateType = i635[50]
  i634.isSpeedBased = !!i635[51]
  i634.hasOnStart = !!i635[52]
  i634.hasOnPlay = !!i635[53]
  i634.hasOnUpdate = !!i635[54]
  i634.hasOnStepComplete = !!i635[55]
  i634.hasOnComplete = !!i635[56]
  i634.hasOnTweenCreated = !!i635[57]
  i634.hasOnRewind = !!i635[58]
  i634.onStart = request.d('UnityEngine.Events.UnityEvent', i635[59], i634.onStart)
  i634.onPlay = request.d('UnityEngine.Events.UnityEvent', i635[60], i634.onPlay)
  i634.onUpdate = request.d('UnityEngine.Events.UnityEvent', i635[61], i634.onUpdate)
  i634.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i635[62], i634.onStepComplete)
  i634.onComplete = request.d('UnityEngine.Events.UnityEvent', i635[63], i634.onComplete)
  i634.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i635[64], i634.onTweenCreated)
  i634.onRewind = request.d('UnityEngine.Events.UnityEvent', i635[65], i634.onRewind)
  return i634
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i636 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i637 = data
  i636.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i637[0], i636.m_PersistentCalls)
  return i636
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

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i642 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i643 = data
  request.r(i643[0], i643[1], 0, i642, 'clip')
  request.r(i643[2], i643[3], 0, i642, 'outputAudioMixerGroup')
  i642.playOnAwake = !!i643[4]
  i642.loop = !!i643[5]
  i642.time = i643[6]
  i642.volume = i643[7]
  i642.pitch = i643[8]
  i642.enabled = !!i643[9]
  return i642
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i644 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i645 = data
  request.r(i645[0], i645[1], 0, i644, 'm_Texture')
  i644.m_UVRect = UnityEngine.Rect.MinMaxRect(i645[2], i645[3], i645[4], i645[5])
  request.r(i645[6], i645[7], 0, i644, 'm_Material')
  i644.m_Maskable = !!i645[8]
  i644.m_Color = new pc.Color(i645[9], i645[10], i645[11], i645[12])
  i644.m_RaycastTarget = !!i645[13]
  i644.m_RaycastPadding = new pc.Vec4( i645[14], i645[15], i645[16], i645[17] )
  return i644
}

Deserializers["LunaController"] = function (request, data, root) {
  var i646 = root || request.c( 'LunaController' )
  var i647 = data
  i646.TimePlay = i647[0]
  i646.CountPlay = i647[1]
  i646.TryAgainLimit = i647[2]
  i646.BGColor = new pc.Color(i647[3], i647[4], i647[5], i647[6])
  i646.GameBGColor = new pc.Color(i647[7], i647[8], i647[9], i647[10])
  i646.LevelTextColor = new pc.Color(i647[11], i647[12], i647[13], i647[14])
  i646.TitleTextColor = new pc.Color(i647[15], i647[16], i647[17], i647[18])
  i646.SubBGColor = new pc.Color(i647[19], i647[20], i647[21], i647[22])
  request.r(i647[23], i647[24], 0, i646, 'Logo')
  i646.LogoScale = i647[25]
  request.r(i647[26], i647[27], 0, i646, 'tryAgain')
  var i649 = i647[28]
  var i648 = []
  for(var i = 0; i < i649.length; i += 2) {
  request.r(i649[i + 0], i649[i + 1], 2, i648, '')
  }
  i646.logoImages = i648
  request.r(i647[29], i647[30], 0, i646, 'time')
  request.r(i647[31], i647[32], 0, i646, 'BGImage')
  request.r(i647[33], i647[34], 0, i646, 'GameBGImage')
  request.r(i647[35], i647[36], 0, i646, 'levelText')
  request.r(i647[37], i647[38], 0, i646, 'titleText')
  request.r(i647[39], i647[40], 0, i646, 'subBG')
  request.r(i647[41], i647[42], 0, i646, 'endCard')
  var i651 = i647[43]
  var i650 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i651.length; i += 2) {
  request.r(i651[i + 0], i651[i + 1], 1, i650, '')
  }
  i646.CTA = i650
  i646.count = i647[44]
  i646.complete = !!i647[45]
  return i646
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i656 = root || request.c( 'LayoutController' )
  var i657 = data
  request.r(i657[0], i657[1], 0, i656, 'CTA')
  i656.hide = !!i657[2]
  return i656
}

Deserializers["AudioController"] = function (request, data, root) {
  var i658 = root || request.c( 'AudioController' )
  var i659 = data
  request.r(i659[0], i659[1], 0, i658, 'BGM')
  request.r(i659[2], i659[3], 0, i658, 'musicSource')
  request.r(i659[4], i659[5], 0, i658, 'SFXPool')
  return i658
}

Deserializers["GameController"] = function (request, data, root) {
  var i660 = root || request.c( 'GameController' )
  var i661 = data
  i660.OnEnd = request.d('System.Action', i661[0], i660.OnEnd)
  i660.OnComplete = request.d('System.Action', i661[1], i660.OnComplete)
  i660.OnRetry = request.d('System.Action', i661[2], i660.OnRetry)
  var i663 = i661[3]
  var i662 = new (System.Collections.Generic.List$1(Bridge.ns('AnimationController')))
  for(var i = 0; i < i663.length; i += 2) {
  request.r(i663[i + 0], i663[i + 1], 1, i662, '')
  }
  i660.skeletons = i662
  request.r(i661[4], i661[5], 0, i660, 'winScene')
  request.r(i661[6], i661[7], 0, i660, 'failScene')
  request.r(i661[8], i661[9], 0, i660, 'stepSound')
  i660.complete = !!i661[10]
  i660.currentStep = i661[11]
  i660.maxStep = i661[12]
  request.r(i661[13], i661[14], 0, i660, 'normalStep')
  request.r(i661[15], i661[16], 0, i660, 'lastStep')
  request.r(i661[17], i661[18], 0, i660, 'currentStepText')
  request.r(i661[19], i661[20], 0, i660, 'maxStepText')
  request.r(i661[21], i661[22], 0, i660, 'slider')
  i660.DelayComplete = i661[23]
  i660.hideSubtitles = !!i661[24]
  i660.subTime = i661[25]
  i660.startSub = i661[26]
  var i665 = i661[27]
  var i664 = new (System.Collections.Generic.List$1(Bridge.ns('Sub')))
  for(var i = 0; i < i665.length; i += 1) {
    i664.add(request.d('Sub', i665[i + 0]));
  }
  i660.subs = i664
  request.r(i661[28], i661[29], 0, i660, 'sub')
  request.r(i661[30], i661[31], 0, i660, 'subText')
  return i660
}

Deserializers["System.Action"] = function (request, data, root) {
  var i666 = root || request.c( 'System.Action' )
  var i667 = data
  return i666
}

Deserializers["Sub"] = function (request, data, root) {
  var i672 = root || request.c( 'Sub' )
  var i673 = data
  request.r(i673[0], i673[1], 0, i672, 'Item')
  i672.Delay = i673[2]
  i672.SubText = i673[3]
  return i672
}

Deserializers["Level114Gameplay"] = function (request, data, root) {
  var i674 = root || request.c( 'Level114Gameplay' )
  var i675 = data
  request.r(i675[0], i675[1], 0, i674, 'game')
  request.r(i675[2], i675[3], 0, i674, 'girl')
  var i677 = i675[4]
  var i676 = []
  for(var i = 0; i < i677.length; i += 2) {
  request.r(i677[i + 0], i677[i + 1], 2, i676, '')
  }
  i674.men = i676
  request.r(i675[5], i675[6], 0, i674, 'board')
  request.r(i675[7], i675[8], 0, i674, 'body')
  request.r(i675[9], i675[10], 0, i674, 'hairTarget')
  var i679 = i675[11]
  var i678 = []
  for(var i = 0; i < i679.length; i += 2) {
  request.r(i679[i + 0], i679[i + 1], 2, i678, '')
  }
  i674.items = i678
  request.r(i675[12], i675[13], 0, i674, 'makeupStars')
  request.r(i675[14], i675[15], 0, i674, 'dressStars')
  request.r(i675[16], i675[17], 0, i674, 'doorOpen')
  request.r(i675[18], i675[19], 0, i674, 'doorClosed')
  var i681 = i675[20]
  var i680 = []
  for(var i = 0; i < i681.length; i += 1) {
    i680.push( request.d('Level114Gameplay+ItemSoundGroup', i681[i + 0]) );
  }
  i674.itemSounds = i680
  var i683 = i675[21]
  var i682 = []
  for(var i = 0; i < i683.length; i += 1) {
    i682.push( request.d('Sound', i683[i + 0]) );
  }
  i674.haircutSounds = i682
  var i685 = i675[22]
  var i684 = []
  for(var i = 0; i < i685.length; i += 1) {
    i684.push( request.d('Sound', i685[i + 0]) );
  }
  i674.winSounds = i684
  return i674
}

Deserializers["Level114Gameplay+ItemSoundGroup"] = function (request, data, root) {
  var i692 = root || request.c( 'Level114Gameplay+ItemSoundGroup' )
  var i693 = data
  i692.item = i693[0]
  var i695 = i693[1]
  var i694 = []
  for(var i = 0; i < i695.length; i += 1) {
    i694.push( request.d('Sound', i695[i + 0]) );
  }
  i692.cues = i694
  return i692
}

Deserializers["Sound"] = function (request, data, root) {
  var i698 = root || request.c( 'Sound' )
  var i699 = data
  i698.TimeDelay = i699[0]
  request.r(i699[1], i699[2], 0, i698, 'Clip')
  return i698
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i700 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i701 = data
  i700.ambientIntensity = i701[0]
  i700.reflectionIntensity = i701[1]
  i700.ambientMode = i701[2]
  i700.ambientLight = new pc.Color(i701[3], i701[4], i701[5], i701[6])
  i700.ambientSkyColor = new pc.Color(i701[7], i701[8], i701[9], i701[10])
  i700.ambientGroundColor = new pc.Color(i701[11], i701[12], i701[13], i701[14])
  i700.ambientEquatorColor = new pc.Color(i701[15], i701[16], i701[17], i701[18])
  i700.fogColor = new pc.Color(i701[19], i701[20], i701[21], i701[22])
  i700.fogEndDistance = i701[23]
  i700.fogStartDistance = i701[24]
  i700.fogDensity = i701[25]
  i700.fog = !!i701[26]
  request.r(i701[27], i701[28], 0, i700, 'skybox')
  i700.fogMode = i701[29]
  var i703 = i701[30]
  var i702 = []
  for(var i = 0; i < i703.length; i += 1) {
    i702.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i703[i + 0]) );
  }
  i700.lightmaps = i702
  i700.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i701[31], i700.lightProbes)
  i700.lightmapsMode = i701[32]
  i700.mixedBakeMode = i701[33]
  i700.environmentLightingMode = i701[34]
  i700.ambientProbe = new pc.SphericalHarmonicsL2(i701[35])
  request.r(i701[36], i701[37], 0, i700, 'customReflection')
  request.r(i701[38], i701[39], 0, i700, 'defaultReflection')
  i700.defaultReflectionMode = i701[40]
  i700.defaultReflectionResolution = i701[41]
  i700.sunLightObjectId = i701[42]
  i700.pixelLightCount = i701[43]
  i700.defaultReflectionHDR = !!i701[44]
  i700.hasLightDataAsset = !!i701[45]
  i700.hasManualGenerate = !!i701[46]
  return i700
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i706 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i707 = data
  request.r(i707[0], i707[1], 0, i706, 'lightmapColor')
  request.r(i707[2], i707[3], 0, i706, 'lightmapDirection')
  request.r(i707[4], i707[5], 0, i706, 'shadowMask')
  return i706
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i708 = root || new UnityEngine.LightProbes()
  var i709 = data
  return i708
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i716 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i717 = data
  var i719 = i717[0]
  var i718 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i719.length; i += 1) {
    i718.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i719[i + 0]));
  }
  i716.ShaderCompilationErrors = i718
  i716.name = i717[1]
  i716.guid = i717[2]
  var i721 = i717[3]
  var i720 = []
  for(var i = 0; i < i721.length; i += 1) {
    i720.push( i721[i + 0] );
  }
  i716.shaderDefinedKeywords = i720
  var i723 = i717[4]
  var i722 = []
  for(var i = 0; i < i723.length; i += 1) {
    i722.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i723[i + 0]) );
  }
  i716.passes = i722
  var i725 = i717[5]
  var i724 = []
  for(var i = 0; i < i725.length; i += 1) {
    i724.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i725[i + 0]) );
  }
  i716.usePasses = i724
  var i727 = i717[6]
  var i726 = []
  for(var i = 0; i < i727.length; i += 1) {
    i726.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i727[i + 0]) );
  }
  i716.defaultParameterValues = i726
  request.r(i717[7], i717[8], 0, i716, 'unityFallbackShader')
  i716.readDepth = !!i717[9]
  i716.hasDepthOnlyPass = !!i717[10]
  i716.isCreatedByShaderGraph = !!i717[11]
  i716.disableBatching = !!i717[12]
  i716.compiled = !!i717[13]
  return i716
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i730 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i731 = data
  i730.shaderName = i731[0]
  i730.errorMessage = i731[1]
  return i730
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i734 = root || new pc.UnityShaderPass()
  var i735 = data
  i734.id = i735[0]
  i734.subShaderIndex = i735[1]
  i734.name = i735[2]
  i734.passType = i735[3]
  i734.grabPassTextureName = i735[4]
  i734.usePass = !!i735[5]
  i734.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i735[6], i734.zTest)
  i734.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i735[7], i734.zWrite)
  i734.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i735[8], i734.culling)
  i734.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i735[9], i734.blending)
  i734.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i735[10], i734.alphaBlending)
  i734.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i735[11], i734.colorWriteMask)
  i734.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i735[12], i734.offsetUnits)
  i734.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i735[13], i734.offsetFactor)
  i734.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i735[14], i734.stencilRef)
  i734.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i735[15], i734.stencilReadMask)
  i734.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i735[16], i734.stencilWriteMask)
  i734.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i735[17], i734.stencilOp)
  i734.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i735[18], i734.stencilOpFront)
  i734.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i735[19], i734.stencilOpBack)
  var i737 = i735[20]
  var i736 = []
  for(var i = 0; i < i737.length; i += 1) {
    i736.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i737[i + 0]) );
  }
  i734.tags = i736
  var i739 = i735[21]
  var i738 = []
  for(var i = 0; i < i739.length; i += 1) {
    i738.push( i739[i + 0] );
  }
  i734.passDefinedKeywords = i738
  var i741 = i735[22]
  var i740 = []
  for(var i = 0; i < i741.length; i += 1) {
    i740.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i741[i + 0]) );
  }
  i734.passDefinedKeywordGroups = i740
  var i743 = i735[23]
  var i742 = []
  for(var i = 0; i < i743.length; i += 1) {
    i742.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i743[i + 0]) );
  }
  i734.variants = i742
  var i745 = i735[24]
  var i744 = []
  for(var i = 0; i < i745.length; i += 1) {
    i744.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i745[i + 0]) );
  }
  i734.excludedVariants = i744
  i734.hasDepthReader = !!i735[25]
  return i734
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i746 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i747 = data
  i746.val = i747[0]
  i746.name = i747[1]
  return i746
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i748 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i749 = data
  i748.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i749[0], i748.src)
  i748.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i749[1], i748.dst)
  i748.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i749[2], i748.op)
  return i748
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i750 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i751 = data
  i750.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i751[0], i750.pass)
  i750.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i751[1], i750.fail)
  i750.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i751[2], i750.zFail)
  i750.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i751[3], i750.comp)
  return i750
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i754 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i755 = data
  i754.name = i755[0]
  i754.value = i755[1]
  return i754
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i758 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i759 = data
  var i761 = i759[0]
  var i760 = []
  for(var i = 0; i < i761.length; i += 1) {
    i760.push( i761[i + 0] );
  }
  i758.keywords = i760
  i758.hasDiscard = !!i759[1]
  return i758
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i764 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i765 = data
  i764.passId = i765[0]
  i764.subShaderIndex = i765[1]
  var i767 = i765[2]
  var i766 = []
  for(var i = 0; i < i767.length; i += 1) {
    i766.push( i767[i + 0] );
  }
  i764.keywords = i766
  i764.vertexProgram = i765[3]
  i764.fragmentProgram = i765[4]
  i764.exportedForWebGl2 = !!i765[5]
  i764.readDepth = !!i765[6]
  return i764
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i770 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i771 = data
  request.r(i771[0], i771[1], 0, i770, 'shader')
  i770.pass = i771[2]
  return i770
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i774 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i775 = data
  i774.name = i775[0]
  i774.type = i775[1]
  i774.value = new pc.Vec4( i775[2], i775[3], i775[4], i775[5] )
  i774.textureValue = i775[6]
  i774.shaderPropertyFlag = i775[7]
  return i774
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i776 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i777 = data
  i776.name = i777[0]
  request.r(i777[1], i777[2], 0, i776, 'texture')
  i776.aabb = i777[3]
  i776.vertices = i777[4]
  i776.triangles = i777[5]
  i776.textureRect = UnityEngine.Rect.MinMaxRect(i777[6], i777[7], i777[8], i777[9])
  i776.packedRect = UnityEngine.Rect.MinMaxRect(i777[10], i777[11], i777[12], i777[13])
  i776.border = new pc.Vec4( i777[14], i777[15], i777[16], i777[17] )
  i776.transparency = i777[18]
  i776.bounds = i777[19]
  i776.pixelsPerUnit = i777[20]
  i776.textureWidth = i777[21]
  i776.textureHeight = i777[22]
  i776.nativeSize = new pc.Vec2( i777[23], i777[24] )
  i776.pivot = new pc.Vec2( i777[25], i777[26] )
  i776.textureRectOffset = new pc.Vec2( i777[27], i777[28] )
  return i776
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i778 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i779 = data
  i778.name = i779[0]
  return i778
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i780 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i781 = data
  i780.name = i781[0]
  i780.ascent = i781[1]
  i780.originalLineHeight = i781[2]
  i780.fontSize = i781[3]
  var i783 = i781[4]
  var i782 = []
  for(var i = 0; i < i783.length; i += 1) {
    i782.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i783[i + 0]) );
  }
  i780.characterInfo = i782
  request.r(i781[5], i781[6], 0, i780, 'texture')
  i780.originalFontSize = i781[7]
  return i780
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i786 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i787 = data
  i786.index = i787[0]
  i786.advance = i787[1]
  i786.bearing = i787[2]
  i786.glyphWidth = i787[3]
  i786.glyphHeight = i787[4]
  i786.minX = i787[5]
  i786.maxX = i787[6]
  i786.minY = i787[7]
  i786.maxY = i787[8]
  i786.uvBottomLeftX = i787[9]
  i786.uvBottomLeftY = i787[10]
  i786.uvBottomRightX = i787[11]
  i786.uvBottomRightY = i787[12]
  i786.uvTopLeftX = i787[13]
  i786.uvTopLeftY = i787[14]
  i786.uvTopRightX = i787[15]
  i786.uvTopRightY = i787[16]
  return i786
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i788 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i789 = data
  i788.name = i789[0]
  i788.bytes64 = i789[1]
  i788.data = i789[2]
  return i788
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i790 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i791 = data
  var i793 = i791[0]
  var i792 = []
  for(var i = 0; i < i793.length; i += 2) {
  request.r(i793[i + 0], i793[i + 1], 2, i792, '')
  }
  i790.atlasAssets = i792
  i790.scale = i791[1]
  request.r(i791[2], i791[3], 0, i790, 'skeletonJSON')
  i790.isUpgradingBlendModeMaterials = !!i791[4]
  i790.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i791[5], i790.blendModeMaterials)
  var i795 = i791[6]
  var i794 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i795.length; i += 2) {
  request.r(i795[i + 0], i795[i + 1], 1, i794, '')
  }
  i790.skeletonDataModifiers = i794
  var i797 = i791[7]
  var i796 = []
  for(var i = 0; i < i797.length; i += 1) {
    i796.push( i797[i + 0] );
  }
  i790.fromAnimation = i796
  var i799 = i791[8]
  var i798 = []
  for(var i = 0; i < i799.length; i += 1) {
    i798.push( i799[i + 0] );
  }
  i790.toAnimation = i798
  i790.duration = i791[9]
  i790.defaultMix = i791[10]
  request.r(i791[11], i791[12], 0, i790, 'controller')
  return i790
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i802 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i803 = data
  i802.applyAdditiveMaterial = !!i803[0]
  var i805 = i803[1]
  var i804 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i805.length; i += 1) {
    i804.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i805[i + 0]));
  }
  i802.additiveMaterials = i804
  var i807 = i803[2]
  var i806 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i807.length; i += 1) {
    i806.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i807[i + 0]));
  }
  i802.multiplyMaterials = i806
  var i809 = i803[3]
  var i808 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i809.length; i += 1) {
    i808.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i809[i + 0]));
  }
  i802.screenMaterials = i808
  i802.requiresBlendModeMaterials = !!i803[4]
  return i802
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i812 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i813 = data
  i812.pageName = i813[0]
  request.r(i813[1], i813[2], 0, i812, 'material')
  return i812
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i816 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i817 = data
  request.r(i817[0], i817[1], 0, i816, 'atlasFile')
  var i819 = i817[2]
  var i818 = []
  for(var i = 0; i < i819.length; i += 2) {
  request.r(i819[i + 0], i819[i + 1], 2, i818, '')
  }
  i816.materials = i818
  i816.textureLoadingMode = i817[3]
  request.r(i817[4], i817[5], 0, i816, 'onDemandTextureLoader')
  return i816
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i820 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i821 = data
  i820.useSafeMode = !!i821[0]
  i820.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i821[1], i820.safeModeOptions)
  i820.timeScale = i821[2]
  i820.unscaledTimeScale = i821[3]
  i820.useSmoothDeltaTime = !!i821[4]
  i820.maxSmoothUnscaledTime = i821[5]
  i820.rewindCallbackMode = i821[6]
  i820.showUnityEditorReport = !!i821[7]
  i820.logBehaviour = i821[8]
  i820.drawGizmos = !!i821[9]
  i820.defaultRecyclable = !!i821[10]
  i820.defaultAutoPlay = i821[11]
  i820.defaultUpdateType = i821[12]
  i820.defaultTimeScaleIndependent = !!i821[13]
  i820.defaultEaseType = i821[14]
  i820.defaultEaseOvershootOrAmplitude = i821[15]
  i820.defaultEasePeriod = i821[16]
  i820.defaultAutoKill = !!i821[17]
  i820.defaultLoopType = i821[18]
  i820.debugMode = !!i821[19]
  i820.debugStoreTargetId = !!i821[20]
  i820.showPreviewPanel = !!i821[21]
  i820.storeSettingsLocation = i821[22]
  i820.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i821[23], i820.modules)
  i820.createASMDEF = !!i821[24]
  i820.showPlayingTweens = !!i821[25]
  i820.showPausedTweens = !!i821[26]
  return i820
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i822 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i823 = data
  i822.logBehaviour = i823[0]
  i822.nestedTweenFailureBehaviour = i823[1]
  return i822
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i824 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i825 = data
  i824.showPanel = !!i825[0]
  i824.audioEnabled = !!i825[1]
  i824.physicsEnabled = !!i825[2]
  i824.physics2DEnabled = !!i825[3]
  i824.spriteEnabled = !!i825[4]
  i824.uiEnabled = !!i825[5]
  i824.textMeshProEnabled = !!i825[6]
  i824.tk2DEnabled = !!i825[7]
  i824.deAudioEnabled = !!i825[8]
  i824.deUnityExtendedEnabled = !!i825[9]
  i824.epoOutlineEnabled = !!i825[10]
  return i824
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i826 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i827 = data
  var i829 = i827[0]
  var i828 = []
  for(var i = 0; i < i829.length; i += 1) {
    i828.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i829[i + 0]) );
  }
  i826.files = i828
  i826.componentToPrefabIds = i827[1]
  return i826
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i832 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i833 = data
  i832.path = i833[0]
  request.r(i833[1], i833[2], 0, i832, 'unityObject')
  return i832
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i834 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i835 = data
  var i837 = i835[0]
  var i836 = []
  for(var i = 0; i < i837.length; i += 1) {
    i836.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i837[i + 0]) );
  }
  i834.scriptsExecutionOrder = i836
  var i839 = i835[1]
  var i838 = []
  for(var i = 0; i < i839.length; i += 1) {
    i838.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i839[i + 0]) );
  }
  i834.sortingLayers = i838
  var i841 = i835[2]
  var i840 = []
  for(var i = 0; i < i841.length; i += 1) {
    i840.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i841[i + 0]) );
  }
  i834.cullingLayers = i840
  i834.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i835[3], i834.timeSettings)
  i834.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i835[4], i834.physicsSettings)
  i834.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i835[5], i834.physics2DSettings)
  i834.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i835[6], i834.qualitySettings)
  i834.enableRealtimeShadows = !!i835[7]
  i834.enableAutoInstancing = !!i835[8]
  i834.enableStaticBatching = !!i835[9]
  i834.enableDynamicBatching = !!i835[10]
  i834.usePreservativeDynamicBatching = !!i835[11]
  i834.lightmapEncodingQuality = i835[12]
  i834.desiredColorSpace = i835[13]
  var i843 = i835[14]
  var i842 = []
  for(var i = 0; i < i843.length; i += 1) {
    i842.push( i843[i + 0] );
  }
  i834.allTags = i842
  return i834
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i846 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i847 = data
  i846.name = i847[0]
  i846.value = i847[1]
  return i846
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i850 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i851 = data
  i850.id = i851[0]
  i850.name = i851[1]
  i850.value = i851[2]
  return i850
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i854 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i855 = data
  i854.id = i855[0]
  i854.name = i855[1]
  return i854
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i856 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i857 = data
  i856.fixedDeltaTime = i857[0]
  i856.maximumDeltaTime = i857[1]
  i856.timeScale = i857[2]
  i856.maximumParticleTimestep = i857[3]
  return i856
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i858 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i859 = data
  i858.gravity = new pc.Vec3( i859[0], i859[1], i859[2] )
  i858.defaultSolverIterations = i859[3]
  i858.bounceThreshold = i859[4]
  i858.autoSyncTransforms = !!i859[5]
  i858.autoSimulation = !!i859[6]
  var i861 = i859[7]
  var i860 = []
  for(var i = 0; i < i861.length; i += 1) {
    i860.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i861[i + 0]) );
  }
  i858.collisionMatrix = i860
  return i858
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i864 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i865 = data
  i864.enabled = !!i865[0]
  i864.layerId = i865[1]
  i864.otherLayerId = i865[2]
  return i864
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i866 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i867 = data
  request.r(i867[0], i867[1], 0, i866, 'material')
  i866.gravity = new pc.Vec2( i867[2], i867[3] )
  i866.positionIterations = i867[4]
  i866.velocityIterations = i867[5]
  i866.velocityThreshold = i867[6]
  i866.maxLinearCorrection = i867[7]
  i866.maxAngularCorrection = i867[8]
  i866.maxTranslationSpeed = i867[9]
  i866.maxRotationSpeed = i867[10]
  i866.baumgarteScale = i867[11]
  i866.baumgarteTOIScale = i867[12]
  i866.timeToSleep = i867[13]
  i866.linearSleepTolerance = i867[14]
  i866.angularSleepTolerance = i867[15]
  i866.defaultContactOffset = i867[16]
  i866.autoSimulation = !!i867[17]
  i866.queriesHitTriggers = !!i867[18]
  i866.queriesStartInColliders = !!i867[19]
  i866.callbacksOnDisable = !!i867[20]
  i866.reuseCollisionCallbacks = !!i867[21]
  i866.autoSyncTransforms = !!i867[22]
  var i869 = i867[23]
  var i868 = []
  for(var i = 0; i < i869.length; i += 1) {
    i868.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i869[i + 0]) );
  }
  i866.collisionMatrix = i868
  return i866
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i872 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i873 = data
  i872.enabled = !!i873[0]
  i872.layerId = i873[1]
  i872.otherLayerId = i873[2]
  return i872
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i874 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i875 = data
  var i877 = i875[0]
  var i876 = []
  for(var i = 0; i < i877.length; i += 1) {
    i876.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i877[i + 0]) );
  }
  i874.qualityLevels = i876
  var i879 = i875[1]
  var i878 = []
  for(var i = 0; i < i879.length; i += 1) {
    i878.push( i879[i + 0] );
  }
  i874.names = i878
  i874.shadows = i875[2]
  i874.anisotropicFiltering = i875[3]
  i874.antiAliasing = i875[4]
  i874.lodBias = i875[5]
  i874.shadowCascades = i875[6]
  i874.shadowDistance = i875[7]
  i874.shadowmaskMode = i875[8]
  i874.shadowProjection = i875[9]
  i874.shadowResolution = i875[10]
  i874.softParticles = !!i875[11]
  i874.softVegetation = !!i875[12]
  i874.activeColorSpace = i875[13]
  i874.desiredColorSpace = i875[14]
  i874.masterTextureLimit = i875[15]
  i874.maxQueuedFrames = i875[16]
  i874.particleRaycastBudget = i875[17]
  i874.pixelLightCount = i875[18]
  i874.realtimeReflectionProbes = !!i875[19]
  i874.shadowCascade2Split = i875[20]
  i874.shadowCascade4Split = new pc.Vec3( i875[21], i875[22], i875[23] )
  i874.streamingMipmapsActive = !!i875[24]
  i874.vSyncCount = i875[25]
  i874.asyncUploadBufferSize = i875[26]
  i874.asyncUploadTimeSlice = i875[27]
  i874.billboardsFaceCameraPosition = !!i875[28]
  i874.shadowNearPlaneOffset = i875[29]
  i874.streamingMipmapsMemoryBudget = i875[30]
  i874.maximumLODLevel = i875[31]
  i874.streamingMipmapsAddAllCameras = !!i875[32]
  i874.streamingMipmapsMaxLevelReduction = i875[33]
  i874.streamingMipmapsRenderersPerFrame = i875[34]
  i874.resolutionScalingFixedDPIFactor = i875[35]
  i874.streamingMipmapsMaxFileIORequests = i875[36]
  i874.currentQualityLevel = i875[37]
  return i874
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i882 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i883 = data
  request.r(i883[0], i883[1], 0, i882, 'm_ObjectArgument')
  i882.m_ObjectArgumentAssemblyTypeName = i883[2]
  i882.m_IntArgument = i883[3]
  i882.m_FloatArgument = i883[4]
  i882.m_StringArgument = i883[5]
  i882.m_BoolArgument = !!i883[6]
  return i882
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"41":[42],"43":[42],"44":[42],"45":[42],"46":[42],"47":[42],"48":[49],"50":[2],"51":[52],"53":[52],"54":[52],"55":[52],"56":[52],"57":[52],"58":[59],"60":[59],"61":[59],"62":[59],"63":[59],"64":[59],"65":[59],"66":[59],"67":[59],"68":[59],"69":[59],"70":[59],"71":[59],"72":[2],"73":[74],"75":[76],"77":[76],"8":[7],"78":[18],"79":[80],"81":[7],"26":[11,7],"82":[74],"18":[11,7],"83":[84,74],"85":[74,86],"87":[74],"88":[52],"89":[59],"90":[80],"91":[92],"93":[94],"95":[2],"96":[97],"98":[7],"99":[11,7],"100":[74],"101":[11,7],"102":[7],"103":[7],"104":[74,7],"105":[7,11],"106":[107],"108":[107],"109":[107],"110":[7],"111":[7],"10":[8],"12":[11,7],"112":[7],"9":[8],"113":[7],"114":[7],"115":[7],"116":[7],"117":[7],"118":[7],"119":[7],"17":[7],"120":[7],"32":[11,7],"121":[7],"122":[7],"123":[7],"16":[7],"13":[11,7],"124":[7],"125":[5],"126":[5],"6":[5],"127":[5],"128":[2],"129":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","Spine.Unity.SkeletonGraphic","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","UnityEngine.MonoBehaviour","Level114Item","Level114Gameplay","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","Spine.Unity.SkeletonSubmeshGraphic","UnityEngine.GameObject","DG.Tweening.DOTweenAnimation","UnityEngine.UI.Button","UnityEngine.AudioSource","UnityEngine.AudioClip","UnityEngine.UI.RawImage","LunaController","LayoutController","AudioController","UnityEngine.Transform","GameController","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.SkeletonRenderer","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "12/01/2026 08:40:36";

Deserializers.lunaDaysRunning = "0.8";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_TamNTM_BEQ_V42_NgocNDL";

Deserializers.lunaAppID = "29138";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1881";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4380";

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

Deserializers.buildID = "8b75b626-6b08-4fca-b011-42d7b9d9a68c";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"],["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

