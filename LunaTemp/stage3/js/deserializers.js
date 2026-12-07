var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i364 = root || request.c( 'UnityEngine.JointSpring' )
  var i365 = data
  i364.spring = i365[0]
  i364.damper = i365[1]
  i364.targetPosition = i365[2]
  return i364
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i366 = root || request.c( 'UnityEngine.JointMotor' )
  var i367 = data
  i366.m_TargetVelocity = i367[0]
  i366.m_Force = i367[1]
  i366.m_FreeSpin = i367[2]
  return i366
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i368 = root || request.c( 'UnityEngine.JointLimits' )
  var i369 = data
  i368.m_Min = i369[0]
  i368.m_Max = i369[1]
  i368.m_Bounciness = i369[2]
  i368.m_BounceMinVelocity = i369[3]
  i368.m_ContactDistance = i369[4]
  i368.minBounce = i369[5]
  i368.maxBounce = i369[6]
  return i368
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i370 = root || request.c( 'UnityEngine.JointDrive' )
  var i371 = data
  i370.m_PositionSpring = i371[0]
  i370.m_PositionDamper = i371[1]
  i370.m_MaximumForce = i371[2]
  i370.m_UseAcceleration = i371[3]
  return i370
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i372 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i373 = data
  i372.m_Spring = i373[0]
  i372.m_Damper = i373[1]
  return i372
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i374 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i375 = data
  i374.m_Limit = i375[0]
  i374.m_Bounciness = i375[1]
  i374.m_ContactDistance = i375[2]
  return i374
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i376 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i377 = data
  i376.m_ExtremumSlip = i377[0]
  i376.m_ExtremumValue = i377[1]
  i376.m_AsymptoteSlip = i377[2]
  i376.m_AsymptoteValue = i377[3]
  i376.m_Stiffness = i377[4]
  return i376
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i378 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i379 = data
  i378.m_LowerAngle = i379[0]
  i378.m_UpperAngle = i379[1]
  return i378
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i380 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i381 = data
  i380.m_MotorSpeed = i381[0]
  i380.m_MaximumMotorTorque = i381[1]
  return i380
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i382 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i383 = data
  i382.m_DampingRatio = i383[0]
  i382.m_Frequency = i383[1]
  i382.m_Angle = i383[2]
  return i382
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i384 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i385 = data
  i384.m_LowerTranslation = i385[0]
  i384.m_UpperTranslation = i385[1]
  return i384
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i386 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i387 = data
  i386.name = i387[0]
  i386.width = i387[1]
  i386.height = i387[2]
  i386.mipmapCount = i387[3]
  i386.anisoLevel = i387[4]
  i386.filterMode = i387[5]
  i386.hdr = !!i387[6]
  i386.format = i387[7]
  i386.wrapMode = i387[8]
  i386.alphaIsTransparency = !!i387[9]
  i386.alphaSource = i387[10]
  i386.graphicsFormat = i387[11]
  i386.sRGBTexture = !!i387[12]
  i386.desiredColorSpace = i387[13]
  i386.wrapU = i387[14]
  i386.wrapV = i387[15]
  return i386
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i388 = root || new pc.UnityMaterial()
  var i389 = data
  i388.name = i389[0]
  request.r(i389[1], i389[2], 0, i388, 'shader')
  i388.renderQueue = i389[3]
  i388.enableInstancing = !!i389[4]
  var i391 = i389[5]
  var i390 = []
  for(var i = 0; i < i391.length; i += 1) {
    i390.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i391[i + 0]) );
  }
  i388.floatParameters = i390
  var i393 = i389[6]
  var i392 = []
  for(var i = 0; i < i393.length; i += 1) {
    i392.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i393[i + 0]) );
  }
  i388.colorParameters = i392
  var i395 = i389[7]
  var i394 = []
  for(var i = 0; i < i395.length; i += 1) {
    i394.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i395[i + 0]) );
  }
  i388.vectorParameters = i394
  var i397 = i389[8]
  var i396 = []
  for(var i = 0; i < i397.length; i += 1) {
    i396.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i397[i + 0]) );
  }
  i388.textureParameters = i396
  var i399 = i389[9]
  var i398 = []
  for(var i = 0; i < i399.length; i += 1) {
    i398.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i399[i + 0]) );
  }
  i388.materialFlags = i398
  return i388
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i402 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i403 = data
  i402.name = i403[0]
  i402.value = i403[1]
  return i402
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i406 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i407 = data
  i406.name = i407[0]
  i406.value = new pc.Color(i407[1], i407[2], i407[3], i407[4])
  return i406
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i410 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i411 = data
  i410.name = i411[0]
  i410.value = new pc.Vec4( i411[1], i411[2], i411[3], i411[4] )
  return i410
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i415 = data
  i414.name = i415[0]
  request.r(i415[1], i415[2], 0, i414, 'value')
  return i414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i418 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i419 = data
  i418.name = i419[0]
  i418.enabled = !!i419[1]
  return i418
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i420 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i421 = data
  i420.name = i421[0]
  i420.index = i421[1]
  i420.startup = !!i421[2]
  return i420
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i423 = data
  i422.aspect = i423[0]
  i422.orthographic = !!i423[1]
  i422.orthographicSize = i423[2]
  i422.backgroundColor = new pc.Color(i423[3], i423[4], i423[5], i423[6])
  i422.nearClipPlane = i423[7]
  i422.farClipPlane = i423[8]
  i422.fieldOfView = i423[9]
  i422.depth = i423[10]
  i422.clearFlags = i423[11]
  i422.cullingMask = i423[12]
  i422.rect = i423[13]
  request.r(i423[14], i423[15], 0, i422, 'targetTexture')
  i422.usePhysicalProperties = !!i423[16]
  i422.focalLength = i423[17]
  i422.sensorSize = new pc.Vec2( i423[18], i423[19] )
  i422.lensShift = new pc.Vec2( i423[20], i423[21] )
  i422.gateFit = i423[22]
  i422.commandBufferCount = i423[23]
  i422.cameraType = i423[24]
  i422.enabled = !!i423[25]
  return i422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i424 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i425 = data
  i424.name = i425[0]
  i424.tagId = i425[1]
  i424.enabled = !!i425[2]
  i424.isStatic = !!i425[3]
  i424.layer = i425[4]
  return i424
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i426 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i427 = data
  request.r(i427[0], i427[1], 0, i426, 'm_FirstSelected')
  i426.m_sendNavigationEvents = !!i427[2]
  i426.m_DragThreshold = i427[3]
  return i426
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i428 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i429 = data
  i428.m_HorizontalAxis = i429[0]
  i428.m_VerticalAxis = i429[1]
  i428.m_SubmitButton = i429[2]
  i428.m_CancelButton = i429[3]
  i428.m_InputActionsPerSecond = i429[4]
  i428.m_RepeatDelay = i429[5]
  i428.m_ForceModuleActive = !!i429[6]
  i428.m_SendPointerHoverToParent = !!i429[7]
  return i428
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i430 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i431 = data
  i430.pivot = new pc.Vec2( i431[0], i431[1] )
  i430.anchorMin = new pc.Vec2( i431[2], i431[3] )
  i430.anchorMax = new pc.Vec2( i431[4], i431[5] )
  i430.sizeDelta = new pc.Vec2( i431[6], i431[7] )
  i430.anchoredPosition3D = new pc.Vec3( i431[8], i431[9], i431[10] )
  i430.rotation = new pc.Quat(i431[11], i431[12], i431[13], i431[14])
  i430.scale = new pc.Vec3( i431[15], i431[16], i431[17] )
  return i430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i432 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i433 = data
  i432.planeDistance = i433[0]
  i432.referencePixelsPerUnit = i433[1]
  i432.isFallbackOverlay = !!i433[2]
  i432.renderMode = i433[3]
  i432.renderOrder = i433[4]
  i432.sortingLayerName = i433[5]
  i432.sortingOrder = i433[6]
  i432.scaleFactor = i433[7]
  request.r(i433[8], i433[9], 0, i432, 'worldCamera')
  i432.overrideSorting = !!i433[10]
  i432.pixelPerfect = !!i433[11]
  i432.targetDisplay = i433[12]
  i432.overridePixelPerfect = !!i433[13]
  i432.enabled = !!i433[14]
  return i432
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i434 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i435 = data
  i434.m_UiScaleMode = i435[0]
  i434.m_ReferencePixelsPerUnit = i435[1]
  i434.m_ScaleFactor = i435[2]
  i434.m_ReferenceResolution = new pc.Vec2( i435[3], i435[4] )
  i434.m_ScreenMatchMode = i435[5]
  i434.m_MatchWidthOrHeight = i435[6]
  i434.m_PhysicalUnit = i435[7]
  i434.m_FallbackScreenDPI = i435[8]
  i434.m_DefaultSpriteDPI = i435[9]
  i434.m_DynamicPixelsPerUnit = i435[10]
  i434.m_PresetInfoIsWorld = !!i435[11]
  return i434
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i436 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i437 = data
  i436.m_IgnoreReversedGraphics = !!i437[0]
  i436.m_BlockingObjects = i437[1]
  i436.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i437[2] )
  return i436
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i438 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i439 = data
  i438.cullTransparentMesh = !!i439[0]
  return i438
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i440 = root || request.c( 'UnityEngine.UI.Image' )
  var i441 = data
  request.r(i441[0], i441[1], 0, i440, 'm_Sprite')
  i440.m_Type = i441[2]
  i440.m_PreserveAspect = !!i441[3]
  i440.m_FillCenter = !!i441[4]
  i440.m_FillMethod = i441[5]
  i440.m_FillAmount = i441[6]
  i440.m_FillClockwise = !!i441[7]
  i440.m_FillOrigin = i441[8]
  i440.m_UseSpriteMesh = !!i441[9]
  i440.m_PixelsPerUnitMultiplier = i441[10]
  request.r(i441[11], i441[12], 0, i440, 'm_Material')
  i440.m_Maskable = !!i441[13]
  i440.m_Color = new pc.Color(i441[14], i441[15], i441[16], i441[17])
  i440.m_RaycastTarget = !!i441[18]
  i440.m_RaycastPadding = new pc.Vec4( i441[19], i441[20], i441[21], i441[22] )
  return i440
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i442 = root || request.c( 'UnityEngine.UI.Text' )
  var i443 = data
  i442.m_FontData = request.d('UnityEngine.UI.FontData', i443[0], i442.m_FontData)
  i442.m_Text = i443[1]
  request.r(i443[2], i443[3], 0, i442, 'm_Material')
  i442.m_Maskable = !!i443[4]
  i442.m_Color = new pc.Color(i443[5], i443[6], i443[7], i443[8])
  i442.m_RaycastTarget = !!i443[9]
  i442.m_RaycastPadding = new pc.Vec4( i443[10], i443[11], i443[12], i443[13] )
  return i442
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i444 = root || request.c( 'UnityEngine.UI.FontData' )
  var i445 = data
  request.r(i445[0], i445[1], 0, i444, 'm_Font')
  i444.m_FontSize = i445[2]
  i444.m_FontStyle = i445[3]
  i444.m_BestFit = !!i445[4]
  i444.m_MinSize = i445[5]
  i444.m_MaxSize = i445[6]
  i444.m_Alignment = i445[7]
  i444.m_AlignByGeometry = !!i445[8]
  i444.m_RichText = !!i445[9]
  i444.m_HorizontalOverflow = i445[10]
  i444.m_VerticalOverflow = i445[11]
  i444.m_LineSpacing = i445[12]
  return i444
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i446 = root || request.c( 'UnityEngine.UI.Slider' )
  var i447 = data
  request.r(i447[0], i447[1], 0, i446, 'm_FillRect')
  request.r(i447[2], i447[3], 0, i446, 'm_HandleRect')
  i446.m_Direction = i447[4]
  i446.m_MinValue = i447[5]
  i446.m_MaxValue = i447[6]
  i446.m_WholeNumbers = !!i447[7]
  i446.m_Value = i447[8]
  i446.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i447[9], i446.m_OnValueChanged)
  i446.m_Navigation = request.d('UnityEngine.UI.Navigation', i447[10], i446.m_Navigation)
  i446.m_Transition = i447[11]
  i446.m_Colors = request.d('UnityEngine.UI.ColorBlock', i447[12], i446.m_Colors)
  i446.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i447[13], i446.m_SpriteState)
  i446.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i447[14], i446.m_AnimationTriggers)
  i446.m_Interactable = !!i447[15]
  request.r(i447[16], i447[17], 0, i446, 'm_TargetGraphic')
  return i446
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i448 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i449 = data
  i448.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i449[0], i448.m_PersistentCalls)
  return i448
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i450 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i451 = data
  var i453 = i451[0]
  var i452 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i453.length; i += 1) {
    i452.add(request.d('UnityEngine.Events.PersistentCall', i453[i + 0]));
  }
  i450.m_Calls = i452
  return i450
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i456 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i457 = data
  request.r(i457[0], i457[1], 0, i456, 'm_Target')
  i456.m_TargetAssemblyTypeName = i457[2]
  i456.m_MethodName = i457[3]
  i456.m_Mode = i457[4]
  i456.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i457[5], i456.m_Arguments)
  i456.m_CallState = i457[6]
  return i456
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i458 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i459 = data
  i458.m_Mode = i459[0]
  i458.m_WrapAround = !!i459[1]
  request.r(i459[2], i459[3], 0, i458, 'm_SelectOnUp')
  request.r(i459[4], i459[5], 0, i458, 'm_SelectOnDown')
  request.r(i459[6], i459[7], 0, i458, 'm_SelectOnLeft')
  request.r(i459[8], i459[9], 0, i458, 'm_SelectOnRight')
  return i458
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i460 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i461 = data
  i460.m_NormalColor = new pc.Color(i461[0], i461[1], i461[2], i461[3])
  i460.m_HighlightedColor = new pc.Color(i461[4], i461[5], i461[6], i461[7])
  i460.m_PressedColor = new pc.Color(i461[8], i461[9], i461[10], i461[11])
  i460.m_SelectedColor = new pc.Color(i461[12], i461[13], i461[14], i461[15])
  i460.m_DisabledColor = new pc.Color(i461[16], i461[17], i461[18], i461[19])
  i460.m_ColorMultiplier = i461[20]
  i460.m_FadeDuration = i461[21]
  return i460
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i462 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i463 = data
  request.r(i463[0], i463[1], 0, i462, 'm_HighlightedSprite')
  request.r(i463[2], i463[3], 0, i462, 'm_PressedSprite')
  request.r(i463[4], i463[5], 0, i462, 'm_SelectedSprite')
  request.r(i463[6], i463[7], 0, i462, 'm_DisabledSprite')
  return i462
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i464 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i465 = data
  i464.m_NormalTrigger = i465[0]
  i464.m_HighlightedTrigger = i465[1]
  i464.m_PressedTrigger = i465[2]
  i464.m_SelectedTrigger = i465[3]
  i464.m_DisabledTrigger = i465[4]
  return i464
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i466 = root || request.c( 'UnityEngine.UI.Mask' )
  var i467 = data
  i466.m_ShowMaskGraphic = !!i467[0]
  return i466
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i468 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i469 = data
  request.r(i469[0], i469[1], 0, i468, 'skeletonDataAsset')
  request.r(i469[2], i469[3], 0, i468, 'additiveMaterial')
  request.r(i469[4], i469[5], 0, i468, 'multiplyMaterial')
  request.r(i469[6], i469[7], 0, i468, 'screenMaterial')
  i468.initialSkinName = i469[8]
  i468.initialFlipX = !!i469[9]
  i468.initialFlipY = !!i469[10]
  i468.startingAnimation = i469[11]
  i468.startingLoop = !!i469[12]
  i468.timeScale = i469[13]
  i468.freeze = !!i469[14]
  i468.layoutScaleMode = i469[15]
  i468.updateWhenInvisible = i469[16]
  i468.allowMultipleCanvasRenderers = !!i469[17]
  var i471 = i469[18]
  var i470 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i471.length; i += 2) {
  request.r(i471[i + 0], i471[i + 1], 1, i470, '')
  }
  i468.canvasRenderers = i470
  i468.enableSeparatorSlots = !!i469[19]
  i468.updateSeparatorPartLocation = !!i469[20]
  i468.updateSeparatorPartScale = !!i469[21]
  i468.disableMeshAssignmentOnOverride = !!i469[22]
  i468.referenceSize = new pc.Vec2( i469[23], i469[24] )
  i468.referenceScale = i469[25]
  i468.rectTransformSize = new pc.Vec2( i469[26], i469[27] )
  i468.editReferenceRect = !!i469[28]
  var i473 = i469[29]
  var i472 = []
  for(var i = 0; i < i473.length; i += 1) {
    i472.push( i473[i + 0] );
  }
  i468.separatorSlotNames = i472
  var i475 = i469[30]
  var i474 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i475.length; i += 2) {
  request.r(i475[i + 0], i475[i + 1], 1, i474, '')
  }
  i468.separatorParts = i474
  i468.meshGenerator = request.d('Spine.Unity.MeshGenerator', i469[31], i468.meshGenerator)
  i468.updateTiming = i469[32]
  i468.unscaledTime = !!i469[33]
  request.r(i469[34], i469[35], 0, i468, 'm_Material')
  i468.m_Maskable = !!i469[36]
  i468.m_Color = new pc.Color(i469[37], i469[38], i469[39], i469[40])
  i468.m_RaycastTarget = !!i469[41]
  i468.m_RaycastPadding = new pc.Vec4( i469[42], i469[43], i469[44], i469[45] )
  return i468
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i482 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i483 = data
  i482.settings = request.d('Spine.Unity.MeshGenerator+Settings', i483[0], i482.settings)
  return i482
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i484 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i485 = data
  i484.useClipping = !!i485[0]
  i484.zSpacing = i485[1]
  i484.pmaVertexColors = !!i485[2]
  i484.tintBlack = !!i485[3]
  i484.canvasGroupTintBlack = !!i485[4]
  i484.calculateTangents = !!i485[5]
  i484.addNormals = !!i485[6]
  i484.immutableTriangles = !!i485[7]
  return i484
}

Deserializers["Spine.Unity.SkeletonSubmeshGraphic"] = function (request, data, root) {
  var i486 = root || request.c( 'Spine.Unity.SkeletonSubmeshGraphic' )
  var i487 = data
  request.r(i487[0], i487[1], 0, i486, 'm_Material')
  i486.m_Maskable = !!i487[2]
  i486.m_Color = new pc.Color(i487[3], i487[4], i487[5], i487[6])
  i486.m_RaycastTarget = !!i487[7]
  i486.m_RaycastPadding = new pc.Vec4( i487[8], i487[9], i487[10], i487[11] )
  return i486
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i488 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i489 = data
  request.r(i489[0], i489[1], 0, i488, 'm_Texture')
  i488.m_UVRect = UnityEngine.Rect.MinMaxRect(i489[2], i489[3], i489[4], i489[5])
  request.r(i489[6], i489[7], 0, i488, 'm_Material')
  i488.m_Maskable = !!i489[8]
  i488.m_Color = new pc.Color(i489[9], i489[10], i489[11], i489[12])
  i488.m_RaycastTarget = !!i489[13]
  i488.m_RaycastPadding = new pc.Vec4( i489[14], i489[15], i489[16], i489[17] )
  return i488
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i490 = root || request.c( 'UnityEngine.UI.Button' )
  var i491 = data
  i490.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i491[0], i490.m_OnClick)
  i490.m_Navigation = request.d('UnityEngine.UI.Navigation', i491[1], i490.m_Navigation)
  i490.m_Transition = i491[2]
  i490.m_Colors = request.d('UnityEngine.UI.ColorBlock', i491[3], i490.m_Colors)
  i490.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i491[4], i490.m_SpriteState)
  i490.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i491[5], i490.m_AnimationTriggers)
  i490.m_Interactable = !!i491[6]
  request.r(i491[7], i491[8], 0, i490, 'm_TargetGraphic')
  return i490
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i492 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i493 = data
  i492.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i493[0], i492.m_PersistentCalls)
  return i492
}

Deserializers["Level111Item"] = function (request, data, root) {
  var i494 = root || request.c( 'Level111Item' )
  var i495 = data
  request.r(i495[0], i495[1], 0, i494, 'level')
  i494.kind = i495[2]
  request.r(i495[3], i495[4], 0, i494, 'dragLayer')
  request.r(i495[5], i495[6], 0, i494, 'icon')
  request.r(i495[7], i495[8], 0, i494, 'dragSprite')
  i494.pickupScale = i495[9]
  return i494
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i496 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i497 = data
  request.r(i497[0], i497[1], 0, i496, 'clip')
  request.r(i497[2], i497[3], 0, i496, 'outputAudioMixerGroup')
  i496.playOnAwake = !!i497[4]
  i496.loop = !!i497[5]
  i496.time = i497[6]
  i496.volume = i497[7]
  i496.pitch = i497[8]
  i496.enabled = !!i497[9]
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

Deserializers["LunaController"] = function (request, data, root) {
  var i502 = root || request.c( 'LunaController' )
  var i503 = data
  i502.TimePlay = i503[0]
  i502.CountPlay = i503[1]
  i502.TryAgainLimit = i503[2]
  i502.BGColor = new pc.Color(i503[3], i503[4], i503[5], i503[6])
  i502.GameBGColor = new pc.Color(i503[7], i503[8], i503[9], i503[10])
  i502.LevelTextColor = new pc.Color(i503[11], i503[12], i503[13], i503[14])
  i502.TitleTextColor = new pc.Color(i503[15], i503[16], i503[17], i503[18])
  i502.SubBGColor = new pc.Color(i503[19], i503[20], i503[21], i503[22])
  request.r(i503[23], i503[24], 0, i502, 'Logo')
  i502.LogoScale = i503[25]
  request.r(i503[26], i503[27], 0, i502, 'tryAgain')
  var i505 = i503[28]
  var i504 = []
  for(var i = 0; i < i505.length; i += 2) {
  request.r(i505[i + 0], i505[i + 1], 2, i504, '')
  }
  i502.logoImages = i504
  request.r(i503[29], i503[30], 0, i502, 'time')
  request.r(i503[31], i503[32], 0, i502, 'BGImage')
  request.r(i503[33], i503[34], 0, i502, 'GameBGImage')
  request.r(i503[35], i503[36], 0, i502, 'levelText')
  request.r(i503[37], i503[38], 0, i502, 'titleText')
  request.r(i503[39], i503[40], 0, i502, 'subBG')
  request.r(i503[41], i503[42], 0, i502, 'endCard')
  var i507 = i503[43]
  var i506 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i507.length; i += 2) {
  request.r(i507[i + 0], i507[i + 1], 1, i506, '')
  }
  i502.CTA = i506
  i502.count = i503[44]
  i502.complete = !!i503[45]
  return i502
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i512 = root || request.c( 'LayoutController' )
  var i513 = data
  request.r(i513[0], i513[1], 0, i512, 'CTA')
  i512.hide = !!i513[2]
  return i512
}

Deserializers["AudioController"] = function (request, data, root) {
  var i514 = root || request.c( 'AudioController' )
  var i515 = data
  request.r(i515[0], i515[1], 0, i514, 'BGM')
  request.r(i515[2], i515[3], 0, i514, 'musicSource')
  request.r(i515[4], i515[5], 0, i514, 'SFXPool')
  return i514
}

Deserializers["GameController"] = function (request, data, root) {
  var i516 = root || request.c( 'GameController' )
  var i517 = data
  i516.OnEnd = request.d('System.Action', i517[0], i516.OnEnd)
  i516.OnComplete = request.d('System.Action', i517[1], i516.OnComplete)
  i516.OnRetry = request.d('System.Action', i517[2], i516.OnRetry)
  var i519 = i517[3]
  var i518 = new (System.Collections.Generic.List$1(Bridge.ns('AnimationController')))
  for(var i = 0; i < i519.length; i += 2) {
  request.r(i519[i + 0], i519[i + 1], 1, i518, '')
  }
  i516.skeletons = i518
  request.r(i517[4], i517[5], 0, i516, 'winScene')
  request.r(i517[6], i517[7], 0, i516, 'failScene')
  request.r(i517[8], i517[9], 0, i516, 'stepSound')
  i516.complete = !!i517[10]
  i516.currentStep = i517[11]
  i516.maxStep = i517[12]
  request.r(i517[13], i517[14], 0, i516, 'normalStep')
  request.r(i517[15], i517[16], 0, i516, 'lastStep')
  request.r(i517[17], i517[18], 0, i516, 'currentStepText')
  request.r(i517[19], i517[20], 0, i516, 'maxStepText')
  request.r(i517[21], i517[22], 0, i516, 'slider')
  i516.DelayComplete = i517[23]
  i516.hideSubtitles = !!i517[24]
  i516.subTime = i517[25]
  i516.startSub = i517[26]
  var i521 = i517[27]
  var i520 = new (System.Collections.Generic.List$1(Bridge.ns('Sub')))
  for(var i = 0; i < i521.length; i += 1) {
    i520.add(request.d('Sub', i521[i + 0]));
  }
  i516.subs = i520
  request.r(i517[28], i517[29], 0, i516, 'sub')
  request.r(i517[30], i517[31], 0, i516, 'subText')
  return i516
}

Deserializers["System.Action"] = function (request, data, root) {
  var i522 = root || request.c( 'System.Action' )
  var i523 = data
  return i522
}

Deserializers["Sub"] = function (request, data, root) {
  var i528 = root || request.c( 'Sub' )
  var i529 = data
  request.r(i529[0], i529[1], 0, i528, 'Item')
  i528.Delay = i529[2]
  i528.SubText = i529[3]
  return i528
}

Deserializers["Level111Gameplay"] = function (request, data, root) {
  var i530 = root || request.c( 'Level111Gameplay' )
  var i531 = data
  request.r(i531[0], i531[1], 0, i530, 'game')
  request.r(i531[2], i531[3], 0, i530, 'girl')
  request.r(i531[4], i531[5], 0, i530, 'man')
  request.r(i531[6], i531[7], 0, i530, 'visitor')
  request.r(i531[8], i531[9], 0, i530, 'scent')
  request.r(i531[10], i531[11], 0, i530, 'odorImage')
  request.r(i531[12], i531[13], 0, i530, 'target')
  request.r(i531[14], i531[15], 0, i530, 'windowTarget')
  request.r(i531[16], i531[17], 0, i530, 'legTarget')
  request.r(i531[18], i531[19], 0, i530, 'rope')
  request.r(i531[20], i531[21], 0, i530, 'closetOpen')
  request.r(i531[22], i531[23], 0, i530, 'curtainOpen')
  request.r(i531[24], i531[25], 0, i530, 'closedWindow')
  request.r(i531[26], i531[27], 0, i530, 'flower')
  request.r(i531[28], i531[29], 0, i530, 'makeup')
  request.r(i531[30], i531[31], 0, i530, 'scissors')
  request.r(i531[32], i531[33], 0, i530, 'tutorialHand')
  var i533 = i531[34]
  var i532 = []
  for(var i = 0; i < i533.length; i += 2) {
  request.r(i533[i + 0], i533[i + 1], 2, i532, '')
  }
  i530.items = i532
  request.r(i531[35], i531[36], 0, i530, 'pickupSound')
  request.r(i531[37], i531[38], 0, i530, 'boyReactionSound')
  request.r(i531[39], i531[40], 0, i530, 'boyVomitSound')
  request.r(i531[41], i531[42], 0, i530, 'boyWinSound')
  var i535 = i531[43]
  var i534 = []
  for(var i = 0; i < i535.length; i += 1) {
    i534.push( request.d('Level111Gameplay+ItemSound', i535[i + 0]) );
  }
  i530.itemSounds = i534
  request.r(i531[44], i531[45], 0, i530, 'curtainSound')
  request.r(i531[46], i531[47], 0, i530, 'ropeCutSound')
  request.r(i531[48], i531[49], 0, i530, 'visitorPanicSound')
  request.r(i531[50], i531[51], 0, i530, 'smokePopSound')
  return i530
}

Deserializers["Level111Gameplay+ItemSound"] = function (request, data, root) {
  var i540 = root || request.c( 'Level111Gameplay+ItemSound' )
  var i541 = data
  i540.item = i541[0]
  request.r(i541[1], i541[2], 0, i540, 'clip')
  i540.delay = i541[3]
  return i540
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i542 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i543 = data
  i542.ambientIntensity = i543[0]
  i542.reflectionIntensity = i543[1]
  i542.ambientMode = i543[2]
  i542.ambientLight = new pc.Color(i543[3], i543[4], i543[5], i543[6])
  i542.ambientSkyColor = new pc.Color(i543[7], i543[8], i543[9], i543[10])
  i542.ambientGroundColor = new pc.Color(i543[11], i543[12], i543[13], i543[14])
  i542.ambientEquatorColor = new pc.Color(i543[15], i543[16], i543[17], i543[18])
  i542.fogColor = new pc.Color(i543[19], i543[20], i543[21], i543[22])
  i542.fogEndDistance = i543[23]
  i542.fogStartDistance = i543[24]
  i542.fogDensity = i543[25]
  i542.fog = !!i543[26]
  request.r(i543[27], i543[28], 0, i542, 'skybox')
  i542.fogMode = i543[29]
  var i545 = i543[30]
  var i544 = []
  for(var i = 0; i < i545.length; i += 1) {
    i544.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i545[i + 0]) );
  }
  i542.lightmaps = i544
  i542.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i543[31], i542.lightProbes)
  i542.lightmapsMode = i543[32]
  i542.mixedBakeMode = i543[33]
  i542.environmentLightingMode = i543[34]
  i542.ambientProbe = new pc.SphericalHarmonicsL2(i543[35])
  request.r(i543[36], i543[37], 0, i542, 'customReflection')
  request.r(i543[38], i543[39], 0, i542, 'defaultReflection')
  i542.defaultReflectionMode = i543[40]
  i542.defaultReflectionResolution = i543[41]
  i542.sunLightObjectId = i543[42]
  i542.pixelLightCount = i543[43]
  i542.defaultReflectionHDR = !!i543[44]
  i542.hasLightDataAsset = !!i543[45]
  i542.hasManualGenerate = !!i543[46]
  return i542
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i548 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i549 = data
  request.r(i549[0], i549[1], 0, i548, 'lightmapColor')
  request.r(i549[2], i549[3], 0, i548, 'lightmapDirection')
  request.r(i549[4], i549[5], 0, i548, 'shadowMask')
  return i548
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i550 = root || new UnityEngine.LightProbes()
  var i551 = data
  return i550
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i558 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i559 = data
  var i561 = i559[0]
  var i560 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i561.length; i += 1) {
    i560.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i561[i + 0]));
  }
  i558.ShaderCompilationErrors = i560
  i558.name = i559[1]
  i558.guid = i559[2]
  var i563 = i559[3]
  var i562 = []
  for(var i = 0; i < i563.length; i += 1) {
    i562.push( i563[i + 0] );
  }
  i558.shaderDefinedKeywords = i562
  var i565 = i559[4]
  var i564 = []
  for(var i = 0; i < i565.length; i += 1) {
    i564.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i565[i + 0]) );
  }
  i558.passes = i564
  var i567 = i559[5]
  var i566 = []
  for(var i = 0; i < i567.length; i += 1) {
    i566.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i567[i + 0]) );
  }
  i558.usePasses = i566
  var i569 = i559[6]
  var i568 = []
  for(var i = 0; i < i569.length; i += 1) {
    i568.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i569[i + 0]) );
  }
  i558.defaultParameterValues = i568
  request.r(i559[7], i559[8], 0, i558, 'unityFallbackShader')
  i558.readDepth = !!i559[9]
  i558.hasDepthOnlyPass = !!i559[10]
  i558.isCreatedByShaderGraph = !!i559[11]
  i558.disableBatching = !!i559[12]
  i558.compiled = !!i559[13]
  return i558
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i572 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i573 = data
  i572.shaderName = i573[0]
  i572.errorMessage = i573[1]
  return i572
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i576 = root || new pc.UnityShaderPass()
  var i577 = data
  i576.id = i577[0]
  i576.subShaderIndex = i577[1]
  i576.name = i577[2]
  i576.passType = i577[3]
  i576.grabPassTextureName = i577[4]
  i576.usePass = !!i577[5]
  i576.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i577[6], i576.zTest)
  i576.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i577[7], i576.zWrite)
  i576.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i577[8], i576.culling)
  i576.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i577[9], i576.blending)
  i576.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i577[10], i576.alphaBlending)
  i576.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i577[11], i576.colorWriteMask)
  i576.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i577[12], i576.offsetUnits)
  i576.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i577[13], i576.offsetFactor)
  i576.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i577[14], i576.stencilRef)
  i576.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i577[15], i576.stencilReadMask)
  i576.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i577[16], i576.stencilWriteMask)
  i576.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i577[17], i576.stencilOp)
  i576.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i577[18], i576.stencilOpFront)
  i576.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i577[19], i576.stencilOpBack)
  var i579 = i577[20]
  var i578 = []
  for(var i = 0; i < i579.length; i += 1) {
    i578.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i579[i + 0]) );
  }
  i576.tags = i578
  var i581 = i577[21]
  var i580 = []
  for(var i = 0; i < i581.length; i += 1) {
    i580.push( i581[i + 0] );
  }
  i576.passDefinedKeywords = i580
  var i583 = i577[22]
  var i582 = []
  for(var i = 0; i < i583.length; i += 1) {
    i582.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i583[i + 0]) );
  }
  i576.passDefinedKeywordGroups = i582
  var i585 = i577[23]
  var i584 = []
  for(var i = 0; i < i585.length; i += 1) {
    i584.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i585[i + 0]) );
  }
  i576.variants = i584
  var i587 = i577[24]
  var i586 = []
  for(var i = 0; i < i587.length; i += 1) {
    i586.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i587[i + 0]) );
  }
  i576.excludedVariants = i586
  i576.hasDepthReader = !!i577[25]
  return i576
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i588 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i589 = data
  i588.val = i589[0]
  i588.name = i589[1]
  return i588
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i590 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i591 = data
  i590.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i591[0], i590.src)
  i590.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i591[1], i590.dst)
  i590.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i591[2], i590.op)
  return i590
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i593 = data
  i592.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i593[0], i592.pass)
  i592.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i593[1], i592.fail)
  i592.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i593[2], i592.zFail)
  i592.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i593[3], i592.comp)
  return i592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i596 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i597 = data
  i596.name = i597[0]
  i596.value = i597[1]
  return i596
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i600 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i601 = data
  var i603 = i601[0]
  var i602 = []
  for(var i = 0; i < i603.length; i += 1) {
    i602.push( i603[i + 0] );
  }
  i600.keywords = i602
  i600.hasDiscard = !!i601[1]
  return i600
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i606 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i607 = data
  i606.passId = i607[0]
  i606.subShaderIndex = i607[1]
  var i609 = i607[2]
  var i608 = []
  for(var i = 0; i < i609.length; i += 1) {
    i608.push( i609[i + 0] );
  }
  i606.keywords = i608
  i606.vertexProgram = i607[3]
  i606.fragmentProgram = i607[4]
  i606.exportedForWebGl2 = !!i607[5]
  i606.readDepth = !!i607[6]
  return i606
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i612 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i613 = data
  request.r(i613[0], i613[1], 0, i612, 'shader')
  i612.pass = i613[2]
  return i612
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i616 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i617 = data
  i616.name = i617[0]
  i616.type = i617[1]
  i616.value = new pc.Vec4( i617[2], i617[3], i617[4], i617[5] )
  i616.textureValue = i617[6]
  i616.shaderPropertyFlag = i617[7]
  return i616
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i618 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i619 = data
  i618.name = i619[0]
  request.r(i619[1], i619[2], 0, i618, 'texture')
  i618.aabb = i619[3]
  i618.vertices = i619[4]
  i618.triangles = i619[5]
  i618.textureRect = UnityEngine.Rect.MinMaxRect(i619[6], i619[7], i619[8], i619[9])
  i618.packedRect = UnityEngine.Rect.MinMaxRect(i619[10], i619[11], i619[12], i619[13])
  i618.border = new pc.Vec4( i619[14], i619[15], i619[16], i619[17] )
  i618.transparency = i619[18]
  i618.bounds = i619[19]
  i618.pixelsPerUnit = i619[20]
  i618.textureWidth = i619[21]
  i618.textureHeight = i619[22]
  i618.nativeSize = new pc.Vec2( i619[23], i619[24] )
  i618.pivot = new pc.Vec2( i619[25], i619[26] )
  i618.textureRectOffset = new pc.Vec2( i619[27], i619[28] )
  return i618
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i620 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i621 = data
  i620.name = i621[0]
  return i620
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i622 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i623 = data
  i622.name = i623[0]
  i622.ascent = i623[1]
  i622.originalLineHeight = i623[2]
  i622.fontSize = i623[3]
  var i625 = i623[4]
  var i624 = []
  for(var i = 0; i < i625.length; i += 1) {
    i624.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i625[i + 0]) );
  }
  i622.characterInfo = i624
  request.r(i623[5], i623[6], 0, i622, 'texture')
  i622.originalFontSize = i623[7]
  return i622
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i628 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i629 = data
  i628.index = i629[0]
  i628.advance = i629[1]
  i628.bearing = i629[2]
  i628.glyphWidth = i629[3]
  i628.glyphHeight = i629[4]
  i628.minX = i629[5]
  i628.maxX = i629[6]
  i628.minY = i629[7]
  i628.maxY = i629[8]
  i628.uvBottomLeftX = i629[9]
  i628.uvBottomLeftY = i629[10]
  i628.uvBottomRightX = i629[11]
  i628.uvBottomRightY = i629[12]
  i628.uvTopLeftX = i629[13]
  i628.uvTopLeftY = i629[14]
  i628.uvTopRightX = i629[15]
  i628.uvTopRightY = i629[16]
  return i628
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i630 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i631 = data
  i630.name = i631[0]
  i630.bytes64 = i631[1]
  i630.data = i631[2]
  return i630
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i632 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i633 = data
  var i635 = i633[0]
  var i634 = []
  for(var i = 0; i < i635.length; i += 2) {
  request.r(i635[i + 0], i635[i + 1], 2, i634, '')
  }
  i632.atlasAssets = i634
  i632.scale = i633[1]
  request.r(i633[2], i633[3], 0, i632, 'skeletonJSON')
  i632.isUpgradingBlendModeMaterials = !!i633[4]
  i632.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i633[5], i632.blendModeMaterials)
  var i637 = i633[6]
  var i636 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i637.length; i += 2) {
  request.r(i637[i + 0], i637[i + 1], 1, i636, '')
  }
  i632.skeletonDataModifiers = i636
  var i639 = i633[7]
  var i638 = []
  for(var i = 0; i < i639.length; i += 1) {
    i638.push( i639[i + 0] );
  }
  i632.fromAnimation = i638
  var i641 = i633[8]
  var i640 = []
  for(var i = 0; i < i641.length; i += 1) {
    i640.push( i641[i + 0] );
  }
  i632.toAnimation = i640
  i632.duration = i633[9]
  i632.defaultMix = i633[10]
  request.r(i633[11], i633[12], 0, i632, 'controller')
  return i632
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i644 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i645 = data
  i644.applyAdditiveMaterial = !!i645[0]
  var i647 = i645[1]
  var i646 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i647.length; i += 1) {
    i646.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i647[i + 0]));
  }
  i644.additiveMaterials = i646
  var i649 = i645[2]
  var i648 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i649.length; i += 1) {
    i648.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i649[i + 0]));
  }
  i644.multiplyMaterials = i648
  var i651 = i645[3]
  var i650 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i651.length; i += 1) {
    i650.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i651[i + 0]));
  }
  i644.screenMaterials = i650
  i644.requiresBlendModeMaterials = !!i645[4]
  return i644
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i654 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i655 = data
  i654.pageName = i655[0]
  request.r(i655[1], i655[2], 0, i654, 'material')
  return i654
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i658 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i659 = data
  request.r(i659[0], i659[1], 0, i658, 'atlasFile')
  var i661 = i659[2]
  var i660 = []
  for(var i = 0; i < i661.length; i += 2) {
  request.r(i661[i + 0], i661[i + 1], 2, i660, '')
  }
  i658.materials = i660
  i658.textureLoadingMode = i659[3]
  request.r(i659[4], i659[5], 0, i658, 'onDemandTextureLoader')
  return i658
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i664 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i665 = data
  i664.useSafeMode = !!i665[0]
  i664.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i665[1], i664.safeModeOptions)
  i664.timeScale = i665[2]
  i664.unscaledTimeScale = i665[3]
  i664.useSmoothDeltaTime = !!i665[4]
  i664.maxSmoothUnscaledTime = i665[5]
  i664.rewindCallbackMode = i665[6]
  i664.showUnityEditorReport = !!i665[7]
  i664.logBehaviour = i665[8]
  i664.drawGizmos = !!i665[9]
  i664.defaultRecyclable = !!i665[10]
  i664.defaultAutoPlay = i665[11]
  i664.defaultUpdateType = i665[12]
  i664.defaultTimeScaleIndependent = !!i665[13]
  i664.defaultEaseType = i665[14]
  i664.defaultEaseOvershootOrAmplitude = i665[15]
  i664.defaultEasePeriod = i665[16]
  i664.defaultAutoKill = !!i665[17]
  i664.defaultLoopType = i665[18]
  i664.debugMode = !!i665[19]
  i664.debugStoreTargetId = !!i665[20]
  i664.showPreviewPanel = !!i665[21]
  i664.storeSettingsLocation = i665[22]
  i664.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i665[23], i664.modules)
  i664.createASMDEF = !!i665[24]
  i664.showPlayingTweens = !!i665[25]
  i664.showPausedTweens = !!i665[26]
  return i664
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i666 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i667 = data
  i666.logBehaviour = i667[0]
  i666.nestedTweenFailureBehaviour = i667[1]
  return i666
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i668 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i669 = data
  i668.showPanel = !!i669[0]
  i668.audioEnabled = !!i669[1]
  i668.physicsEnabled = !!i669[2]
  i668.physics2DEnabled = !!i669[3]
  i668.spriteEnabled = !!i669[4]
  i668.uiEnabled = !!i669[5]
  i668.textMeshProEnabled = !!i669[6]
  i668.tk2DEnabled = !!i669[7]
  i668.deAudioEnabled = !!i669[8]
  i668.deUnityExtendedEnabled = !!i669[9]
  i668.epoOutlineEnabled = !!i669[10]
  return i668
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i670 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i671 = data
  var i673 = i671[0]
  var i672 = []
  for(var i = 0; i < i673.length; i += 1) {
    i672.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i673[i + 0]) );
  }
  i670.files = i672
  i670.componentToPrefabIds = i671[1]
  return i670
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i676 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i677 = data
  i676.path = i677[0]
  request.r(i677[1], i677[2], 0, i676, 'unityObject')
  return i676
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i678 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i679 = data
  var i681 = i679[0]
  var i680 = []
  for(var i = 0; i < i681.length; i += 1) {
    i680.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i681[i + 0]) );
  }
  i678.scriptsExecutionOrder = i680
  var i683 = i679[1]
  var i682 = []
  for(var i = 0; i < i683.length; i += 1) {
    i682.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i683[i + 0]) );
  }
  i678.sortingLayers = i682
  var i685 = i679[2]
  var i684 = []
  for(var i = 0; i < i685.length; i += 1) {
    i684.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i685[i + 0]) );
  }
  i678.cullingLayers = i684
  i678.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i679[3], i678.timeSettings)
  i678.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i679[4], i678.physicsSettings)
  i678.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i679[5], i678.physics2DSettings)
  i678.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i679[6], i678.qualitySettings)
  i678.enableRealtimeShadows = !!i679[7]
  i678.enableAutoInstancing = !!i679[8]
  i678.enableStaticBatching = !!i679[9]
  i678.enableDynamicBatching = !!i679[10]
  i678.usePreservativeDynamicBatching = !!i679[11]
  i678.lightmapEncodingQuality = i679[12]
  i678.desiredColorSpace = i679[13]
  var i687 = i679[14]
  var i686 = []
  for(var i = 0; i < i687.length; i += 1) {
    i686.push( i687[i + 0] );
  }
  i678.allTags = i686
  return i678
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i690 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i691 = data
  i690.name = i691[0]
  i690.value = i691[1]
  return i690
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i694 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i695 = data
  i694.id = i695[0]
  i694.name = i695[1]
  i694.value = i695[2]
  return i694
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i698 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i699 = data
  i698.id = i699[0]
  i698.name = i699[1]
  return i698
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i700 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i701 = data
  i700.fixedDeltaTime = i701[0]
  i700.maximumDeltaTime = i701[1]
  i700.timeScale = i701[2]
  i700.maximumParticleTimestep = i701[3]
  return i700
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i702 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i703 = data
  i702.gravity = new pc.Vec3( i703[0], i703[1], i703[2] )
  i702.defaultSolverIterations = i703[3]
  i702.bounceThreshold = i703[4]
  i702.autoSyncTransforms = !!i703[5]
  i702.autoSimulation = !!i703[6]
  var i705 = i703[7]
  var i704 = []
  for(var i = 0; i < i705.length; i += 1) {
    i704.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i705[i + 0]) );
  }
  i702.collisionMatrix = i704
  return i702
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i708 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i709 = data
  i708.enabled = !!i709[0]
  i708.layerId = i709[1]
  i708.otherLayerId = i709[2]
  return i708
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i710 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i711 = data
  request.r(i711[0], i711[1], 0, i710, 'material')
  i710.gravity = new pc.Vec2( i711[2], i711[3] )
  i710.positionIterations = i711[4]
  i710.velocityIterations = i711[5]
  i710.velocityThreshold = i711[6]
  i710.maxLinearCorrection = i711[7]
  i710.maxAngularCorrection = i711[8]
  i710.maxTranslationSpeed = i711[9]
  i710.maxRotationSpeed = i711[10]
  i710.baumgarteScale = i711[11]
  i710.baumgarteTOIScale = i711[12]
  i710.timeToSleep = i711[13]
  i710.linearSleepTolerance = i711[14]
  i710.angularSleepTolerance = i711[15]
  i710.defaultContactOffset = i711[16]
  i710.autoSimulation = !!i711[17]
  i710.queriesHitTriggers = !!i711[18]
  i710.queriesStartInColliders = !!i711[19]
  i710.callbacksOnDisable = !!i711[20]
  i710.reuseCollisionCallbacks = !!i711[21]
  i710.autoSyncTransforms = !!i711[22]
  var i713 = i711[23]
  var i712 = []
  for(var i = 0; i < i713.length; i += 1) {
    i712.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i713[i + 0]) );
  }
  i710.collisionMatrix = i712
  return i710
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i716 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i717 = data
  i716.enabled = !!i717[0]
  i716.layerId = i717[1]
  i716.otherLayerId = i717[2]
  return i716
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i718 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i719 = data
  var i721 = i719[0]
  var i720 = []
  for(var i = 0; i < i721.length; i += 1) {
    i720.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i721[i + 0]) );
  }
  i718.qualityLevels = i720
  var i723 = i719[1]
  var i722 = []
  for(var i = 0; i < i723.length; i += 1) {
    i722.push( i723[i + 0] );
  }
  i718.names = i722
  i718.shadows = i719[2]
  i718.anisotropicFiltering = i719[3]
  i718.antiAliasing = i719[4]
  i718.lodBias = i719[5]
  i718.shadowCascades = i719[6]
  i718.shadowDistance = i719[7]
  i718.shadowmaskMode = i719[8]
  i718.shadowProjection = i719[9]
  i718.shadowResolution = i719[10]
  i718.softParticles = !!i719[11]
  i718.softVegetation = !!i719[12]
  i718.activeColorSpace = i719[13]
  i718.desiredColorSpace = i719[14]
  i718.masterTextureLimit = i719[15]
  i718.maxQueuedFrames = i719[16]
  i718.particleRaycastBudget = i719[17]
  i718.pixelLightCount = i719[18]
  i718.realtimeReflectionProbes = !!i719[19]
  i718.shadowCascade2Split = i719[20]
  i718.shadowCascade4Split = new pc.Vec3( i719[21], i719[22], i719[23] )
  i718.streamingMipmapsActive = !!i719[24]
  i718.vSyncCount = i719[25]
  i718.asyncUploadBufferSize = i719[26]
  i718.asyncUploadTimeSlice = i719[27]
  i718.billboardsFaceCameraPosition = !!i719[28]
  i718.shadowNearPlaneOffset = i719[29]
  i718.streamingMipmapsMemoryBudget = i719[30]
  i718.maximumLODLevel = i719[31]
  i718.streamingMipmapsAddAllCameras = !!i719[32]
  i718.streamingMipmapsMaxLevelReduction = i719[33]
  i718.streamingMipmapsRenderersPerFrame = i719[34]
  i718.resolutionScalingFixedDPIFactor = i719[35]
  i718.streamingMipmapsMaxFileIORequests = i719[36]
  i718.currentQualityLevel = i719[37]
  return i718
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i726 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i727 = data
  request.r(i727[0], i727[1], 0, i726, 'm_ObjectArgument')
  i726.m_ObjectArgumentAssemblyTypeName = i727[2]
  i726.m_IntArgument = i727[3]
  i726.m_FloatArgument = i727[4]
  i726.m_StringArgument = i727[5]
  i726.m_BoolArgument = !!i727[6]
  return i726
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"39":[40],"41":[40],"42":[40],"43":[40],"44":[40],"45":[40],"46":[47],"48":[2],"49":[50],"51":[50],"52":[50],"53":[50],"54":[50],"55":[50],"56":[57],"58":[57],"59":[57],"60":[57],"61":[57],"62":[57],"63":[57],"64":[57],"65":[57],"66":[57],"67":[57],"68":[57],"69":[57],"70":[2],"71":[72],"73":[74],"75":[74],"8":[7],"76":[18],"77":[78],"79":[7],"21":[11,7],"80":[72],"18":[11,7],"81":[82,72],"83":[72,84],"85":[72],"86":[50],"87":[57],"88":[78],"89":[90],"91":[92],"93":[2],"94":[95],"96":[7],"97":[11,7],"98":[72],"99":[11,7],"100":[7],"101":[7],"102":[72,7],"103":[7,11],"104":[105],"106":[105],"107":[105],"108":[7],"109":[7],"10":[8],"12":[11,7],"110":[7],"9":[8],"111":[7],"112":[7],"113":[7],"114":[7],"115":[7],"116":[7],"117":[7],"17":[7],"118":[7],"22":[11,7],"119":[7],"120":[7],"121":[7],"16":[7],"13":[11,7],"122":[7],"123":[5],"124":[5],"6":[5],"125":[5],"126":[2],"127":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","Spine.Unity.SkeletonGraphic","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","Spine.Unity.SkeletonSubmeshGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.Button","UnityEngine.MonoBehaviour","Level111Item","Level111Gameplay","UnityEngine.AudioSource","UnityEngine.AudioClip","DG.Tweening.DOTweenAnimation","LunaController","LayoutController","UnityEngine.GameObject","AudioController","UnityEngine.Transform","GameController","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.SkeletonRenderer","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "12/01/2026 08:40:36";

Deserializers.lunaDaysRunning = "5.8";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_TamNTM_BEQ_V43_NgocNDL";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1880";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4364";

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

Deserializers.buildID = "a0fbcf6c-c19b-48e9-af44-28d24c01d724";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"],["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

