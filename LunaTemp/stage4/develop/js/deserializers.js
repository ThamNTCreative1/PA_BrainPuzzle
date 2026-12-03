var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i374 = root || request.c( 'UnityEngine.JointSpring' )
  var i375 = data
  i374.spring = i375[0]
  i374.damper = i375[1]
  i374.targetPosition = i375[2]
  return i374
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i376 = root || request.c( 'UnityEngine.JointMotor' )
  var i377 = data
  i376.m_TargetVelocity = i377[0]
  i376.m_Force = i377[1]
  i376.m_FreeSpin = i377[2]
  return i376
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i378 = root || request.c( 'UnityEngine.JointLimits' )
  var i379 = data
  i378.m_Min = i379[0]
  i378.m_Max = i379[1]
  i378.m_Bounciness = i379[2]
  i378.m_BounceMinVelocity = i379[3]
  i378.m_ContactDistance = i379[4]
  i378.minBounce = i379[5]
  i378.maxBounce = i379[6]
  return i378
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i380 = root || request.c( 'UnityEngine.JointDrive' )
  var i381 = data
  i380.m_PositionSpring = i381[0]
  i380.m_PositionDamper = i381[1]
  i380.m_MaximumForce = i381[2]
  i380.m_UseAcceleration = i381[3]
  return i380
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i382 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i383 = data
  i382.m_Spring = i383[0]
  i382.m_Damper = i383[1]
  return i382
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i384 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i385 = data
  i384.m_Limit = i385[0]
  i384.m_Bounciness = i385[1]
  i384.m_ContactDistance = i385[2]
  return i384
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i386 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i387 = data
  i386.m_ExtremumSlip = i387[0]
  i386.m_ExtremumValue = i387[1]
  i386.m_AsymptoteSlip = i387[2]
  i386.m_AsymptoteValue = i387[3]
  i386.m_Stiffness = i387[4]
  return i386
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i388 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i389 = data
  i388.m_LowerAngle = i389[0]
  i388.m_UpperAngle = i389[1]
  return i388
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i390 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i391 = data
  i390.m_MotorSpeed = i391[0]
  i390.m_MaximumMotorTorque = i391[1]
  return i390
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i392 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i393 = data
  i392.m_DampingRatio = i393[0]
  i392.m_Frequency = i393[1]
  i392.m_Angle = i393[2]
  return i392
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i394 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i395 = data
  i394.m_LowerTranslation = i395[0]
  i394.m_UpperTranslation = i395[1]
  return i394
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i396 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i397 = data
  i396.name = i397[0]
  i396.width = i397[1]
  i396.height = i397[2]
  i396.mipmapCount = i397[3]
  i396.anisoLevel = i397[4]
  i396.filterMode = i397[5]
  i396.hdr = !!i397[6]
  i396.format = i397[7]
  i396.wrapMode = i397[8]
  i396.alphaIsTransparency = !!i397[9]
  i396.alphaSource = i397[10]
  i396.graphicsFormat = i397[11]
  i396.sRGBTexture = !!i397[12]
  i396.desiredColorSpace = i397[13]
  i396.wrapU = i397[14]
  i396.wrapV = i397[15]
  return i396
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i398 = root || new pc.UnityMaterial()
  var i399 = data
  i398.name = i399[0]
  request.r(i399[1], i399[2], 0, i398, 'shader')
  i398.renderQueue = i399[3]
  i398.enableInstancing = !!i399[4]
  var i401 = i399[5]
  var i400 = []
  for(var i = 0; i < i401.length; i += 1) {
    i400.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i401[i + 0]) );
  }
  i398.floatParameters = i400
  var i403 = i399[6]
  var i402 = []
  for(var i = 0; i < i403.length; i += 1) {
    i402.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i403[i + 0]) );
  }
  i398.colorParameters = i402
  var i405 = i399[7]
  var i404 = []
  for(var i = 0; i < i405.length; i += 1) {
    i404.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i405[i + 0]) );
  }
  i398.vectorParameters = i404
  var i407 = i399[8]
  var i406 = []
  for(var i = 0; i < i407.length; i += 1) {
    i406.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i407[i + 0]) );
  }
  i398.textureParameters = i406
  var i409 = i399[9]
  var i408 = []
  for(var i = 0; i < i409.length; i += 1) {
    i408.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i409[i + 0]) );
  }
  i398.materialFlags = i408
  return i398
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i412 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i413 = data
  i412.name = i413[0]
  i412.value = i413[1]
  return i412
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i416 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i417 = data
  i416.name = i417[0]
  i416.value = new pc.Color(i417[1], i417[2], i417[3], i417[4])
  return i416
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i420 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i421 = data
  i420.name = i421[0]
  i420.value = new pc.Vec4( i421[1], i421[2], i421[3], i421[4] )
  return i420
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i424 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i425 = data
  i424.name = i425[0]
  request.r(i425[1], i425[2], 0, i424, 'value')
  return i424
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i428 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i429 = data
  i428.name = i429[0]
  i428.enabled = !!i429[1]
  return i428
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i430 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i431 = data
  i430.name = i431[0]
  i430.index = i431[1]
  i430.startup = !!i431[2]
  return i430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i432 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i433 = data
  i432.aspect = i433[0]
  i432.orthographic = !!i433[1]
  i432.orthographicSize = i433[2]
  i432.backgroundColor = new pc.Color(i433[3], i433[4], i433[5], i433[6])
  i432.nearClipPlane = i433[7]
  i432.farClipPlane = i433[8]
  i432.fieldOfView = i433[9]
  i432.depth = i433[10]
  i432.clearFlags = i433[11]
  i432.cullingMask = i433[12]
  i432.rect = i433[13]
  request.r(i433[14], i433[15], 0, i432, 'targetTexture')
  i432.usePhysicalProperties = !!i433[16]
  i432.focalLength = i433[17]
  i432.sensorSize = new pc.Vec2( i433[18], i433[19] )
  i432.lensShift = new pc.Vec2( i433[20], i433[21] )
  i432.gateFit = i433[22]
  i432.commandBufferCount = i433[23]
  i432.cameraType = i433[24]
  i432.enabled = !!i433[25]
  return i432
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i435 = data
  i434.name = i435[0]
  i434.tagId = i435[1]
  i434.enabled = !!i435[2]
  i434.isStatic = !!i435[3]
  i434.layer = i435[4]
  return i434
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i436 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i437 = data
  request.r(i437[0], i437[1], 0, i436, 'm_FirstSelected')
  i436.m_sendNavigationEvents = !!i437[2]
  i436.m_DragThreshold = i437[3]
  return i436
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i438 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i439 = data
  i438.m_HorizontalAxis = i439[0]
  i438.m_VerticalAxis = i439[1]
  i438.m_SubmitButton = i439[2]
  i438.m_CancelButton = i439[3]
  i438.m_InputActionsPerSecond = i439[4]
  i438.m_RepeatDelay = i439[5]
  i438.m_ForceModuleActive = !!i439[6]
  i438.m_SendPointerHoverToParent = !!i439[7]
  return i438
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i440 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i441 = data
  i440.pivot = new pc.Vec2( i441[0], i441[1] )
  i440.anchorMin = new pc.Vec2( i441[2], i441[3] )
  i440.anchorMax = new pc.Vec2( i441[4], i441[5] )
  i440.sizeDelta = new pc.Vec2( i441[6], i441[7] )
  i440.anchoredPosition3D = new pc.Vec3( i441[8], i441[9], i441[10] )
  i440.rotation = new pc.Quat(i441[11], i441[12], i441[13], i441[14])
  i440.scale = new pc.Vec3( i441[15], i441[16], i441[17] )
  return i440
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i442 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i443 = data
  i442.planeDistance = i443[0]
  i442.referencePixelsPerUnit = i443[1]
  i442.isFallbackOverlay = !!i443[2]
  i442.renderMode = i443[3]
  i442.renderOrder = i443[4]
  i442.sortingLayerName = i443[5]
  i442.sortingOrder = i443[6]
  i442.scaleFactor = i443[7]
  request.r(i443[8], i443[9], 0, i442, 'worldCamera')
  i442.overrideSorting = !!i443[10]
  i442.pixelPerfect = !!i443[11]
  i442.targetDisplay = i443[12]
  i442.overridePixelPerfect = !!i443[13]
  i442.enabled = !!i443[14]
  return i442
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i444 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i445 = data
  i444.m_UiScaleMode = i445[0]
  i444.m_ReferencePixelsPerUnit = i445[1]
  i444.m_ScaleFactor = i445[2]
  i444.m_ReferenceResolution = new pc.Vec2( i445[3], i445[4] )
  i444.m_ScreenMatchMode = i445[5]
  i444.m_MatchWidthOrHeight = i445[6]
  i444.m_PhysicalUnit = i445[7]
  i444.m_FallbackScreenDPI = i445[8]
  i444.m_DefaultSpriteDPI = i445[9]
  i444.m_DynamicPixelsPerUnit = i445[10]
  i444.m_PresetInfoIsWorld = !!i445[11]
  return i444
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i446 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i447 = data
  i446.m_IgnoreReversedGraphics = !!i447[0]
  i446.m_BlockingObjects = i447[1]
  i446.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i447[2] )
  return i446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i448 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i449 = data
  i448.cullTransparentMesh = !!i449[0]
  return i448
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i450 = root || request.c( 'UnityEngine.UI.Image' )
  var i451 = data
  request.r(i451[0], i451[1], 0, i450, 'm_Sprite')
  i450.m_Type = i451[2]
  i450.m_PreserveAspect = !!i451[3]
  i450.m_FillCenter = !!i451[4]
  i450.m_FillMethod = i451[5]
  i450.m_FillAmount = i451[6]
  i450.m_FillClockwise = !!i451[7]
  i450.m_FillOrigin = i451[8]
  i450.m_UseSpriteMesh = !!i451[9]
  i450.m_PixelsPerUnitMultiplier = i451[10]
  request.r(i451[11], i451[12], 0, i450, 'm_Material')
  i450.m_Maskable = !!i451[13]
  i450.m_Color = new pc.Color(i451[14], i451[15], i451[16], i451[17])
  i450.m_RaycastTarget = !!i451[18]
  i450.m_RaycastPadding = new pc.Vec4( i451[19], i451[20], i451[21], i451[22] )
  return i450
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i452 = root || request.c( 'UnityEngine.UI.Text' )
  var i453 = data
  i452.m_FontData = request.d('UnityEngine.UI.FontData', i453[0], i452.m_FontData)
  i452.m_Text = i453[1]
  request.r(i453[2], i453[3], 0, i452, 'm_Material')
  i452.m_Maskable = !!i453[4]
  i452.m_Color = new pc.Color(i453[5], i453[6], i453[7], i453[8])
  i452.m_RaycastTarget = !!i453[9]
  i452.m_RaycastPadding = new pc.Vec4( i453[10], i453[11], i453[12], i453[13] )
  return i452
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i454 = root || request.c( 'UnityEngine.UI.FontData' )
  var i455 = data
  request.r(i455[0], i455[1], 0, i454, 'm_Font')
  i454.m_FontSize = i455[2]
  i454.m_FontStyle = i455[3]
  i454.m_BestFit = !!i455[4]
  i454.m_MinSize = i455[5]
  i454.m_MaxSize = i455[6]
  i454.m_Alignment = i455[7]
  i454.m_AlignByGeometry = !!i455[8]
  i454.m_RichText = !!i455[9]
  i454.m_HorizontalOverflow = i455[10]
  i454.m_VerticalOverflow = i455[11]
  i454.m_LineSpacing = i455[12]
  return i454
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i456 = root || request.c( 'UnityEngine.UI.Slider' )
  var i457 = data
  request.r(i457[0], i457[1], 0, i456, 'm_FillRect')
  request.r(i457[2], i457[3], 0, i456, 'm_HandleRect')
  i456.m_Direction = i457[4]
  i456.m_MinValue = i457[5]
  i456.m_MaxValue = i457[6]
  i456.m_WholeNumbers = !!i457[7]
  i456.m_Value = i457[8]
  i456.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i457[9], i456.m_OnValueChanged)
  i456.m_Navigation = request.d('UnityEngine.UI.Navigation', i457[10], i456.m_Navigation)
  i456.m_Transition = i457[11]
  i456.m_Colors = request.d('UnityEngine.UI.ColorBlock', i457[12], i456.m_Colors)
  i456.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i457[13], i456.m_SpriteState)
  i456.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i457[14], i456.m_AnimationTriggers)
  i456.m_Interactable = !!i457[15]
  request.r(i457[16], i457[17], 0, i456, 'm_TargetGraphic')
  return i456
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i458 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i459 = data
  i458.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i459[0], i458.m_PersistentCalls)
  return i458
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i460 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i461 = data
  var i463 = i461[0]
  var i462 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i463.length; i += 1) {
    i462.add(request.d('UnityEngine.Events.PersistentCall', i463[i + 0]));
  }
  i460.m_Calls = i462
  return i460
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i466 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i467 = data
  request.r(i467[0], i467[1], 0, i466, 'm_Target')
  i466.m_TargetAssemblyTypeName = i467[2]
  i466.m_MethodName = i467[3]
  i466.m_Mode = i467[4]
  i466.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i467[5], i466.m_Arguments)
  i466.m_CallState = i467[6]
  return i466
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i468 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i469 = data
  i468.m_Mode = i469[0]
  i468.m_WrapAround = !!i469[1]
  request.r(i469[2], i469[3], 0, i468, 'm_SelectOnUp')
  request.r(i469[4], i469[5], 0, i468, 'm_SelectOnDown')
  request.r(i469[6], i469[7], 0, i468, 'm_SelectOnLeft')
  request.r(i469[8], i469[9], 0, i468, 'm_SelectOnRight')
  return i468
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i470 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i471 = data
  i470.m_NormalColor = new pc.Color(i471[0], i471[1], i471[2], i471[3])
  i470.m_HighlightedColor = new pc.Color(i471[4], i471[5], i471[6], i471[7])
  i470.m_PressedColor = new pc.Color(i471[8], i471[9], i471[10], i471[11])
  i470.m_SelectedColor = new pc.Color(i471[12], i471[13], i471[14], i471[15])
  i470.m_DisabledColor = new pc.Color(i471[16], i471[17], i471[18], i471[19])
  i470.m_ColorMultiplier = i471[20]
  i470.m_FadeDuration = i471[21]
  return i470
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i472 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i473 = data
  request.r(i473[0], i473[1], 0, i472, 'm_HighlightedSprite')
  request.r(i473[2], i473[3], 0, i472, 'm_PressedSprite')
  request.r(i473[4], i473[5], 0, i472, 'm_SelectedSprite')
  request.r(i473[6], i473[7], 0, i472, 'm_DisabledSprite')
  return i472
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i474 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i475 = data
  i474.m_NormalTrigger = i475[0]
  i474.m_HighlightedTrigger = i475[1]
  i474.m_PressedTrigger = i475[2]
  i474.m_SelectedTrigger = i475[3]
  i474.m_DisabledTrigger = i475[4]
  return i474
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i476 = root || request.c( 'UnityEngine.UI.Mask' )
  var i477 = data
  i476.m_ShowMaskGraphic = !!i477[0]
  return i476
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i478 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i479 = data
  request.r(i479[0], i479[1], 0, i478, 'skeletonDataAsset')
  request.r(i479[2], i479[3], 0, i478, 'additiveMaterial')
  request.r(i479[4], i479[5], 0, i478, 'multiplyMaterial')
  request.r(i479[6], i479[7], 0, i478, 'screenMaterial')
  i478.initialSkinName = i479[8]
  i478.initialFlipX = !!i479[9]
  i478.initialFlipY = !!i479[10]
  i478.startingAnimation = i479[11]
  i478.startingLoop = !!i479[12]
  i478.timeScale = i479[13]
  i478.freeze = !!i479[14]
  i478.layoutScaleMode = i479[15]
  i478.updateWhenInvisible = i479[16]
  i478.allowMultipleCanvasRenderers = !!i479[17]
  var i481 = i479[18]
  var i480 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i481.length; i += 2) {
  request.r(i481[i + 0], i481[i + 1], 1, i480, '')
  }
  i478.canvasRenderers = i480
  i478.enableSeparatorSlots = !!i479[19]
  i478.updateSeparatorPartLocation = !!i479[20]
  i478.updateSeparatorPartScale = !!i479[21]
  i478.disableMeshAssignmentOnOverride = !!i479[22]
  i478.referenceSize = new pc.Vec2( i479[23], i479[24] )
  i478.referenceScale = i479[25]
  i478.rectTransformSize = new pc.Vec2( i479[26], i479[27] )
  i478.editReferenceRect = !!i479[28]
  var i483 = i479[29]
  var i482 = []
  for(var i = 0; i < i483.length; i += 1) {
    i482.push( i483[i + 0] );
  }
  i478.separatorSlotNames = i482
  var i485 = i479[30]
  var i484 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i485.length; i += 2) {
  request.r(i485[i + 0], i485[i + 1], 1, i484, '')
  }
  i478.separatorParts = i484
  i478.meshGenerator = request.d('Spine.Unity.MeshGenerator', i479[31], i478.meshGenerator)
  i478.updateTiming = i479[32]
  i478.unscaledTime = !!i479[33]
  request.r(i479[34], i479[35], 0, i478, 'm_Material')
  i478.m_Maskable = !!i479[36]
  i478.m_Color = new pc.Color(i479[37], i479[38], i479[39], i479[40])
  i478.m_RaycastTarget = !!i479[41]
  i478.m_RaycastPadding = new pc.Vec4( i479[42], i479[43], i479[44], i479[45] )
  return i478
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i492 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i493 = data
  i492.settings = request.d('Spine.Unity.MeshGenerator+Settings', i493[0], i492.settings)
  return i492
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i494 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i495 = data
  i494.useClipping = !!i495[0]
  i494.zSpacing = i495[1]
  i494.pmaVertexColors = !!i495[2]
  i494.tintBlack = !!i495[3]
  i494.canvasGroupTintBlack = !!i495[4]
  i494.calculateTangents = !!i495[5]
  i494.addNormals = !!i495[6]
  i494.immutableTriangles = !!i495[7]
  return i494
}

Deserializers["Spine.Unity.SkeletonSubmeshGraphic"] = function (request, data, root) {
  var i496 = root || request.c( 'Spine.Unity.SkeletonSubmeshGraphic' )
  var i497 = data
  request.r(i497[0], i497[1], 0, i496, 'm_Material')
  i496.m_Maskable = !!i497[2]
  i496.m_Color = new pc.Color(i497[3], i497[4], i497[5], i497[6])
  i496.m_RaycastTarget = !!i497[7]
  i496.m_RaycastPadding = new pc.Vec4( i497[8], i497[9], i497[10], i497[11] )
  return i496
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i498 = root || request.c( 'UnityEngine.UI.Button' )
  var i499 = data
  i498.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i499[0], i498.m_OnClick)
  i498.m_Navigation = request.d('UnityEngine.UI.Navigation', i499[1], i498.m_Navigation)
  i498.m_Transition = i499[2]
  i498.m_Colors = request.d('UnityEngine.UI.ColorBlock', i499[3], i498.m_Colors)
  i498.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i499[4], i498.m_SpriteState)
  i498.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i499[5], i498.m_AnimationTriggers)
  i498.m_Interactable = !!i499[6]
  request.r(i499[7], i499[8], 0, i498, 'm_TargetGraphic')
  return i498
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i500 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i501 = data
  i500.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i501[0], i500.m_PersistentCalls)
  return i500
}

Deserializers["Level93Scratch"] = function (request, data, root) {
  var i502 = root || request.c( 'Level93Scratch' )
  var i503 = data
  request.r(i503[0], i503[1], 0, i502, 'screenFlash')
  request.r(i503[2], i503[3], 0, i502, 'hurtSound')
  request.r(i503[4], i503[5], 0, i502, 'm_Material')
  i502.m_Maskable = !!i503[6]
  i502.m_Color = new pc.Color(i503[7], i503[8], i503[9], i503[10])
  i502.m_RaycastTarget = !!i503[11]
  i502.m_RaycastPadding = new pc.Vec4( i503[12], i503[13], i503[14], i503[15] )
  return i502
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i504 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i505 = data
  request.r(i505[0], i505[1], 0, i504, 'clip')
  request.r(i505[2], i505[3], 0, i504, 'outputAudioMixerGroup')
  i504.playOnAwake = !!i505[4]
  i504.loop = !!i505[5]
  i504.time = i505[6]
  i504.volume = i505[7]
  i504.pitch = i505[8]
  i504.enabled = !!i505[9]
  return i504
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i506 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i507 = data
  i506.targetIsSelf = !!i507[0]
  request.r(i507[1], i507[2], 0, i506, 'targetGO')
  i506.tweenTargetIsTargetGO = !!i507[3]
  i506.delay = i507[4]
  i506.duration = i507[5]
  i506.easeType = i507[6]
  i506.easeCurve = new pc.AnimationCurve( { keys_flow: i507[7] } )
  i506.loopType = i507[8]
  i506.loops = i507[9]
  i506.id = i507[10]
  i506.isRelative = !!i507[11]
  i506.isFrom = !!i507[12]
  i506.isIndependentUpdate = !!i507[13]
  i506.autoKill = !!i507[14]
  i506.autoGenerate = !!i507[15]
  i506.isActive = !!i507[16]
  i506.isValid = !!i507[17]
  request.r(i507[18], i507[19], 0, i506, 'target')
  i506.animationType = i507[20]
  i506.targetType = i507[21]
  i506.forcedTargetType = i507[22]
  i506.autoPlay = !!i507[23]
  i506.useTargetAsV3 = !!i507[24]
  i506.endValueFloat = i507[25]
  i506.endValueV3 = new pc.Vec3( i507[26], i507[27], i507[28] )
  i506.endValueV2 = new pc.Vec2( i507[29], i507[30] )
  i506.endValueColor = new pc.Color(i507[31], i507[32], i507[33], i507[34])
  i506.endValueString = i507[35]
  i506.endValueRect = UnityEngine.Rect.MinMaxRect(i507[36], i507[37], i507[38], i507[39])
  request.r(i507[40], i507[41], 0, i506, 'endValueTransform')
  i506.optionalBool0 = !!i507[42]
  i506.optionalBool1 = !!i507[43]
  i506.optionalFloat0 = i507[44]
  i506.optionalInt0 = i507[45]
  i506.optionalRotationMode = i507[46]
  i506.optionalScrambleMode = i507[47]
  i506.optionalShakeRandomnessMode = i507[48]
  i506.optionalString = i507[49]
  i506.updateType = i507[50]
  i506.isSpeedBased = !!i507[51]
  i506.hasOnStart = !!i507[52]
  i506.hasOnPlay = !!i507[53]
  i506.hasOnUpdate = !!i507[54]
  i506.hasOnStepComplete = !!i507[55]
  i506.hasOnComplete = !!i507[56]
  i506.hasOnTweenCreated = !!i507[57]
  i506.hasOnRewind = !!i507[58]
  i506.onStart = request.d('UnityEngine.Events.UnityEvent', i507[59], i506.onStart)
  i506.onPlay = request.d('UnityEngine.Events.UnityEvent', i507[60], i506.onPlay)
  i506.onUpdate = request.d('UnityEngine.Events.UnityEvent', i507[61], i506.onUpdate)
  i506.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i507[62], i506.onStepComplete)
  i506.onComplete = request.d('UnityEngine.Events.UnityEvent', i507[63], i506.onComplete)
  i506.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i507[64], i506.onTweenCreated)
  i506.onRewind = request.d('UnityEngine.Events.UnityEvent', i507[65], i506.onRewind)
  return i506
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i508 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i509 = data
  i508.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i509[0], i508.m_PersistentCalls)
  return i508
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i510 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i511 = data
  request.r(i511[0], i511[1], 0, i510, 'm_Texture')
  i510.m_UVRect = UnityEngine.Rect.MinMaxRect(i511[2], i511[3], i511[4], i511[5])
  request.r(i511[6], i511[7], 0, i510, 'm_Material')
  i510.m_Maskable = !!i511[8]
  i510.m_Color = new pc.Color(i511[9], i511[10], i511[11], i511[12])
  i510.m_RaycastTarget = !!i511[13]
  i510.m_RaycastPadding = new pc.Vec4( i511[14], i511[15], i511[16], i511[17] )
  return i510
}

Deserializers["LunaController"] = function (request, data, root) {
  var i512 = root || request.c( 'LunaController' )
  var i513 = data
  i512.TimePlay = i513[0]
  i512.CountPlay = i513[1]
  i512.TryAgainLimit = i513[2]
  i512.BGColor = new pc.Color(i513[3], i513[4], i513[5], i513[6])
  i512.GameBGColor = new pc.Color(i513[7], i513[8], i513[9], i513[10])
  i512.LevelTextColor = new pc.Color(i513[11], i513[12], i513[13], i513[14])
  i512.TitleTextColor = new pc.Color(i513[15], i513[16], i513[17], i513[18])
  i512.SubBGColor = new pc.Color(i513[19], i513[20], i513[21], i513[22])
  request.r(i513[23], i513[24], 0, i512, 'Logo')
  i512.LogoScale = i513[25]
  request.r(i513[26], i513[27], 0, i512, 'tryAgain')
  var i515 = i513[28]
  var i514 = []
  for(var i = 0; i < i515.length; i += 2) {
  request.r(i515[i + 0], i515[i + 1], 2, i514, '')
  }
  i512.logoImages = i514
  request.r(i513[29], i513[30], 0, i512, 'time')
  request.r(i513[31], i513[32], 0, i512, 'BGImage')
  request.r(i513[33], i513[34], 0, i512, 'GameBGImage')
  request.r(i513[35], i513[36], 0, i512, 'levelText')
  request.r(i513[37], i513[38], 0, i512, 'titleText')
  request.r(i513[39], i513[40], 0, i512, 'subBG')
  request.r(i513[41], i513[42], 0, i512, 'endCard')
  var i517 = i513[43]
  var i516 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i517.length; i += 2) {
  request.r(i517[i + 0], i517[i + 1], 1, i516, '')
  }
  i512.CTA = i516
  i512.count = i513[44]
  i512.complete = !!i513[45]
  return i512
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i522 = root || request.c( 'LayoutController' )
  var i523 = data
  request.r(i523[0], i523[1], 0, i522, 'CTA')
  i522.hide = !!i523[2]
  return i522
}

Deserializers["AudioController"] = function (request, data, root) {
  var i524 = root || request.c( 'AudioController' )
  var i525 = data
  request.r(i525[0], i525[1], 0, i524, 'BGM')
  request.r(i525[2], i525[3], 0, i524, 'musicSource')
  request.r(i525[4], i525[5], 0, i524, 'SFXPool')
  return i524
}

Deserializers["GameController"] = function (request, data, root) {
  var i526 = root || request.c( 'GameController' )
  var i527 = data
  i526.OnEnd = request.d('System.Action', i527[0], i526.OnEnd)
  i526.OnComplete = request.d('System.Action', i527[1], i526.OnComplete)
  i526.OnRetry = request.d('System.Action', i527[2], i526.OnRetry)
  var i529 = i527[3]
  var i528 = new (System.Collections.Generic.List$1(Bridge.ns('AnimationController')))
  for(var i = 0; i < i529.length; i += 2) {
  request.r(i529[i + 0], i529[i + 1], 1, i528, '')
  }
  i526.skeletons = i528
  request.r(i527[4], i527[5], 0, i526, 'winScene')
  request.r(i527[6], i527[7], 0, i526, 'failScene')
  request.r(i527[8], i527[9], 0, i526, 'stepSound')
  i526.complete = !!i527[10]
  i526.currentStep = i527[11]
  i526.maxStep = i527[12]
  request.r(i527[13], i527[14], 0, i526, 'normalStep')
  request.r(i527[15], i527[16], 0, i526, 'lastStep')
  request.r(i527[17], i527[18], 0, i526, 'currentStepText')
  request.r(i527[19], i527[20], 0, i526, 'maxStepText')
  request.r(i527[21], i527[22], 0, i526, 'slider')
  i526.DelayComplete = i527[23]
  i526.hideSubtitles = !!i527[24]
  i526.subTime = i527[25]
  i526.startSub = i527[26]
  var i531 = i527[27]
  var i530 = new (System.Collections.Generic.List$1(Bridge.ns('Sub')))
  for(var i = 0; i < i531.length; i += 1) {
    i530.add(request.d('Sub', i531[i + 0]));
  }
  i526.subs = i530
  request.r(i527[28], i527[29], 0, i526, 'sub')
  request.r(i527[30], i527[31], 0, i526, 'subText')
  return i526
}

Deserializers["System.Action"] = function (request, data, root) {
  var i532 = root || request.c( 'System.Action' )
  var i533 = data
  return i532
}

Deserializers["Sub"] = function (request, data, root) {
  var i538 = root || request.c( 'Sub' )
  var i539 = data
  request.r(i539[0], i539[1], 0, i538, 'Item')
  i538.Delay = i539[2]
  i538.SubText = i539[3]
  return i538
}

Deserializers["Level93Gameplay"] = function (request, data, root) {
  var i540 = root || request.c( 'Level93Gameplay' )
  var i541 = data
  request.r(i541[0], i541[1], 0, i540, 'game')
  request.r(i541[2], i541[3], 0, i540, 'artwork')
  request.r(i541[4], i541[5], 0, i540, 'voice')
  request.r(i541[6], i541[7], 0, i540, 'scratch')
  request.r(i541[8], i541[9], 0, i540, 'question')
  request.r(i541[10], i541[11], 0, i540, 'reply')
  request.r(i541[12], i541[13], 0, i540, 'questionBubble')
  request.r(i541[14], i541[15], 0, i540, 'replyBubble')
  request.r(i541[16], i541[17], 0, i540, 'choices')
  var i543 = i541[18]
  var i542 = []
  for(var i = 0; i < i543.length; i += 2) {
  request.r(i543[i + 0], i543[i + 1], 2, i542, '')
  }
  i540.buttons = i542
  request.r(i541[19], i541[20], 0, i540, 'tutorialHand')
  var i545 = i541[21]
  var i544 = []
  for(var i = 0; i < i545.length; i += 2) {
  request.r(i545[i + 0], i545[i + 1], 2, i544, '')
  }
  i540.labels = i544
  var i547 = i541[22]
  var i546 = []
  for(var i = 0; i < i547.length; i += 1) {
    i546.push( request.d('Level93Gameplay+Round', i547[i + 0]) );
  }
  i540.rounds = i546
  request.r(i541[23], i541[24], 0, i540, 'winVoice')
  request.r(i541[25], i541[26], 0, i540, 'failVoice')
  return i540
}

Deserializers["Level93Gameplay+Round"] = function (request, data, root) {
  var i554 = root || request.c( 'Level93Gameplay+Round' )
  var i555 = data
  i554.question = i555[0]
  request.r(i555[1], i555[2], 0, i554, 'questionVoice')
  var i557 = i555[3]
  var i556 = []
  for(var i = 0; i < i557.length; i += 1) {
    i556.push( i557[i + 0] );
  }
  i554.answers = i556
  var i559 = i555[4]
  var i558 = []
  for(var i = 0; i < i559.length; i += 2) {
  request.r(i559[i + 0], i559[i + 1], 2, i558, '')
  }
  i554.answerVoices = i558
  i554.correct = i555[5]
  return i554
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i562 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i563 = data
  i562.ambientIntensity = i563[0]
  i562.reflectionIntensity = i563[1]
  i562.ambientMode = i563[2]
  i562.ambientLight = new pc.Color(i563[3], i563[4], i563[5], i563[6])
  i562.ambientSkyColor = new pc.Color(i563[7], i563[8], i563[9], i563[10])
  i562.ambientGroundColor = new pc.Color(i563[11], i563[12], i563[13], i563[14])
  i562.ambientEquatorColor = new pc.Color(i563[15], i563[16], i563[17], i563[18])
  i562.fogColor = new pc.Color(i563[19], i563[20], i563[21], i563[22])
  i562.fogEndDistance = i563[23]
  i562.fogStartDistance = i563[24]
  i562.fogDensity = i563[25]
  i562.fog = !!i563[26]
  request.r(i563[27], i563[28], 0, i562, 'skybox')
  i562.fogMode = i563[29]
  var i565 = i563[30]
  var i564 = []
  for(var i = 0; i < i565.length; i += 1) {
    i564.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i565[i + 0]) );
  }
  i562.lightmaps = i564
  i562.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i563[31], i562.lightProbes)
  i562.lightmapsMode = i563[32]
  i562.mixedBakeMode = i563[33]
  i562.environmentLightingMode = i563[34]
  i562.ambientProbe = new pc.SphericalHarmonicsL2(i563[35])
  request.r(i563[36], i563[37], 0, i562, 'customReflection')
  request.r(i563[38], i563[39], 0, i562, 'defaultReflection')
  i562.defaultReflectionMode = i563[40]
  i562.defaultReflectionResolution = i563[41]
  i562.sunLightObjectId = i563[42]
  i562.pixelLightCount = i563[43]
  i562.defaultReflectionHDR = !!i563[44]
  i562.hasLightDataAsset = !!i563[45]
  i562.hasManualGenerate = !!i563[46]
  return i562
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i568 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i569 = data
  request.r(i569[0], i569[1], 0, i568, 'lightmapColor')
  request.r(i569[2], i569[3], 0, i568, 'lightmapDirection')
  request.r(i569[4], i569[5], 0, i568, 'shadowMask')
  return i568
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i570 = root || new UnityEngine.LightProbes()
  var i571 = data
  return i570
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i578 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i579 = data
  var i581 = i579[0]
  var i580 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i581.length; i += 1) {
    i580.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i581[i + 0]));
  }
  i578.ShaderCompilationErrors = i580
  i578.name = i579[1]
  i578.guid = i579[2]
  var i583 = i579[3]
  var i582 = []
  for(var i = 0; i < i583.length; i += 1) {
    i582.push( i583[i + 0] );
  }
  i578.shaderDefinedKeywords = i582
  var i585 = i579[4]
  var i584 = []
  for(var i = 0; i < i585.length; i += 1) {
    i584.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i585[i + 0]) );
  }
  i578.passes = i584
  var i587 = i579[5]
  var i586 = []
  for(var i = 0; i < i587.length; i += 1) {
    i586.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i587[i + 0]) );
  }
  i578.usePasses = i586
  var i589 = i579[6]
  var i588 = []
  for(var i = 0; i < i589.length; i += 1) {
    i588.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i589[i + 0]) );
  }
  i578.defaultParameterValues = i588
  request.r(i579[7], i579[8], 0, i578, 'unityFallbackShader')
  i578.readDepth = !!i579[9]
  i578.hasDepthOnlyPass = !!i579[10]
  i578.isCreatedByShaderGraph = !!i579[11]
  i578.disableBatching = !!i579[12]
  i578.compiled = !!i579[13]
  return i578
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i593 = data
  i592.shaderName = i593[0]
  i592.errorMessage = i593[1]
  return i592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i596 = root || new pc.UnityShaderPass()
  var i597 = data
  i596.id = i597[0]
  i596.subShaderIndex = i597[1]
  i596.name = i597[2]
  i596.passType = i597[3]
  i596.grabPassTextureName = i597[4]
  i596.usePass = !!i597[5]
  i596.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[6], i596.zTest)
  i596.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[7], i596.zWrite)
  i596.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[8], i596.culling)
  i596.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i597[9], i596.blending)
  i596.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i597[10], i596.alphaBlending)
  i596.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[11], i596.colorWriteMask)
  i596.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[12], i596.offsetUnits)
  i596.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[13], i596.offsetFactor)
  i596.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[14], i596.stencilRef)
  i596.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[15], i596.stencilReadMask)
  i596.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[16], i596.stencilWriteMask)
  i596.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i597[17], i596.stencilOp)
  i596.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i597[18], i596.stencilOpFront)
  i596.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i597[19], i596.stencilOpBack)
  var i599 = i597[20]
  var i598 = []
  for(var i = 0; i < i599.length; i += 1) {
    i598.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i599[i + 0]) );
  }
  i596.tags = i598
  var i601 = i597[21]
  var i600 = []
  for(var i = 0; i < i601.length; i += 1) {
    i600.push( i601[i + 0] );
  }
  i596.passDefinedKeywords = i600
  var i603 = i597[22]
  var i602 = []
  for(var i = 0; i < i603.length; i += 1) {
    i602.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i603[i + 0]) );
  }
  i596.passDefinedKeywordGroups = i602
  var i605 = i597[23]
  var i604 = []
  for(var i = 0; i < i605.length; i += 1) {
    i604.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i605[i + 0]) );
  }
  i596.variants = i604
  var i607 = i597[24]
  var i606 = []
  for(var i = 0; i < i607.length; i += 1) {
    i606.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i607[i + 0]) );
  }
  i596.excludedVariants = i606
  i596.hasDepthReader = !!i597[25]
  return i596
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i608 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i609 = data
  i608.val = i609[0]
  i608.name = i609[1]
  return i608
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i610 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i611 = data
  i610.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i611[0], i610.src)
  i610.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i611[1], i610.dst)
  i610.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i611[2], i610.op)
  return i610
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i612 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i613 = data
  i612.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i613[0], i612.pass)
  i612.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i613[1], i612.fail)
  i612.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i613[2], i612.zFail)
  i612.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i613[3], i612.comp)
  return i612
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i616 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i617 = data
  i616.name = i617[0]
  i616.value = i617[1]
  return i616
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i620 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i621 = data
  var i623 = i621[0]
  var i622 = []
  for(var i = 0; i < i623.length; i += 1) {
    i622.push( i623[i + 0] );
  }
  i620.keywords = i622
  i620.hasDiscard = !!i621[1]
  return i620
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i626 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i627 = data
  i626.passId = i627[0]
  i626.subShaderIndex = i627[1]
  var i629 = i627[2]
  var i628 = []
  for(var i = 0; i < i629.length; i += 1) {
    i628.push( i629[i + 0] );
  }
  i626.keywords = i628
  i626.vertexProgram = i627[3]
  i626.fragmentProgram = i627[4]
  i626.exportedForWebGl2 = !!i627[5]
  i626.readDepth = !!i627[6]
  return i626
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i632 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i633 = data
  request.r(i633[0], i633[1], 0, i632, 'shader')
  i632.pass = i633[2]
  return i632
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i636 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i637 = data
  i636.name = i637[0]
  i636.type = i637[1]
  i636.value = new pc.Vec4( i637[2], i637[3], i637[4], i637[5] )
  i636.textureValue = i637[6]
  i636.shaderPropertyFlag = i637[7]
  return i636
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i638 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i639 = data
  i638.name = i639[0]
  request.r(i639[1], i639[2], 0, i638, 'texture')
  i638.aabb = i639[3]
  i638.vertices = i639[4]
  i638.triangles = i639[5]
  i638.textureRect = UnityEngine.Rect.MinMaxRect(i639[6], i639[7], i639[8], i639[9])
  i638.packedRect = UnityEngine.Rect.MinMaxRect(i639[10], i639[11], i639[12], i639[13])
  i638.border = new pc.Vec4( i639[14], i639[15], i639[16], i639[17] )
  i638.transparency = i639[18]
  i638.bounds = i639[19]
  i638.pixelsPerUnit = i639[20]
  i638.textureWidth = i639[21]
  i638.textureHeight = i639[22]
  i638.nativeSize = new pc.Vec2( i639[23], i639[24] )
  i638.pivot = new pc.Vec2( i639[25], i639[26] )
  i638.textureRectOffset = new pc.Vec2( i639[27], i639[28] )
  return i638
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i640 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i641 = data
  i640.name = i641[0]
  return i640
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i642 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i643 = data
  i642.name = i643[0]
  i642.ascent = i643[1]
  i642.originalLineHeight = i643[2]
  i642.fontSize = i643[3]
  var i645 = i643[4]
  var i644 = []
  for(var i = 0; i < i645.length; i += 1) {
    i644.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i645[i + 0]) );
  }
  i642.characterInfo = i644
  request.r(i643[5], i643[6], 0, i642, 'texture')
  i642.originalFontSize = i643[7]
  return i642
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i648 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i649 = data
  i648.index = i649[0]
  i648.advance = i649[1]
  i648.bearing = i649[2]
  i648.glyphWidth = i649[3]
  i648.glyphHeight = i649[4]
  i648.minX = i649[5]
  i648.maxX = i649[6]
  i648.minY = i649[7]
  i648.maxY = i649[8]
  i648.uvBottomLeftX = i649[9]
  i648.uvBottomLeftY = i649[10]
  i648.uvBottomRightX = i649[11]
  i648.uvBottomRightY = i649[12]
  i648.uvTopLeftX = i649[13]
  i648.uvTopLeftY = i649[14]
  i648.uvTopRightX = i649[15]
  i648.uvTopRightY = i649[16]
  return i648
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i650 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i651 = data
  i650.name = i651[0]
  i650.bytes64 = i651[1]
  i650.data = i651[2]
  return i650
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i652 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i653 = data
  var i655 = i653[0]
  var i654 = []
  for(var i = 0; i < i655.length; i += 2) {
  request.r(i655[i + 0], i655[i + 1], 2, i654, '')
  }
  i652.atlasAssets = i654
  i652.scale = i653[1]
  request.r(i653[2], i653[3], 0, i652, 'skeletonJSON')
  i652.isUpgradingBlendModeMaterials = !!i653[4]
  i652.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i653[5], i652.blendModeMaterials)
  var i657 = i653[6]
  var i656 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i657.length; i += 2) {
  request.r(i657[i + 0], i657[i + 1], 1, i656, '')
  }
  i652.skeletonDataModifiers = i656
  var i659 = i653[7]
  var i658 = []
  for(var i = 0; i < i659.length; i += 1) {
    i658.push( i659[i + 0] );
  }
  i652.fromAnimation = i658
  var i661 = i653[8]
  var i660 = []
  for(var i = 0; i < i661.length; i += 1) {
    i660.push( i661[i + 0] );
  }
  i652.toAnimation = i660
  i652.duration = i653[9]
  i652.defaultMix = i653[10]
  request.r(i653[11], i653[12], 0, i652, 'controller')
  return i652
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i664 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i665 = data
  i664.applyAdditiveMaterial = !!i665[0]
  var i667 = i665[1]
  var i666 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i667.length; i += 1) {
    i666.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i667[i + 0]));
  }
  i664.additiveMaterials = i666
  var i669 = i665[2]
  var i668 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i669.length; i += 1) {
    i668.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i669[i + 0]));
  }
  i664.multiplyMaterials = i668
  var i671 = i665[3]
  var i670 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i671.length; i += 1) {
    i670.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i671[i + 0]));
  }
  i664.screenMaterials = i670
  i664.requiresBlendModeMaterials = !!i665[4]
  return i664
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i674 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i675 = data
  i674.pageName = i675[0]
  request.r(i675[1], i675[2], 0, i674, 'material')
  return i674
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i678 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i679 = data
  request.r(i679[0], i679[1], 0, i678, 'atlasFile')
  var i681 = i679[2]
  var i680 = []
  for(var i = 0; i < i681.length; i += 2) {
  request.r(i681[i + 0], i681[i + 1], 2, i680, '')
  }
  i678.materials = i680
  i678.textureLoadingMode = i679[3]
  request.r(i679[4], i679[5], 0, i678, 'onDemandTextureLoader')
  return i678
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i684 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i685 = data
  i684.useSafeMode = !!i685[0]
  i684.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i685[1], i684.safeModeOptions)
  i684.timeScale = i685[2]
  i684.unscaledTimeScale = i685[3]
  i684.useSmoothDeltaTime = !!i685[4]
  i684.maxSmoothUnscaledTime = i685[5]
  i684.rewindCallbackMode = i685[6]
  i684.showUnityEditorReport = !!i685[7]
  i684.logBehaviour = i685[8]
  i684.drawGizmos = !!i685[9]
  i684.defaultRecyclable = !!i685[10]
  i684.defaultAutoPlay = i685[11]
  i684.defaultUpdateType = i685[12]
  i684.defaultTimeScaleIndependent = !!i685[13]
  i684.defaultEaseType = i685[14]
  i684.defaultEaseOvershootOrAmplitude = i685[15]
  i684.defaultEasePeriod = i685[16]
  i684.defaultAutoKill = !!i685[17]
  i684.defaultLoopType = i685[18]
  i684.debugMode = !!i685[19]
  i684.debugStoreTargetId = !!i685[20]
  i684.showPreviewPanel = !!i685[21]
  i684.storeSettingsLocation = i685[22]
  i684.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i685[23], i684.modules)
  i684.createASMDEF = !!i685[24]
  i684.showPlayingTweens = !!i685[25]
  i684.showPausedTweens = !!i685[26]
  return i684
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i686 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i687 = data
  i686.logBehaviour = i687[0]
  i686.nestedTweenFailureBehaviour = i687[1]
  return i686
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i688 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i689 = data
  i688.showPanel = !!i689[0]
  i688.audioEnabled = !!i689[1]
  i688.physicsEnabled = !!i689[2]
  i688.physics2DEnabled = !!i689[3]
  i688.spriteEnabled = !!i689[4]
  i688.uiEnabled = !!i689[5]
  i688.textMeshProEnabled = !!i689[6]
  i688.tk2DEnabled = !!i689[7]
  i688.deAudioEnabled = !!i689[8]
  i688.deUnityExtendedEnabled = !!i689[9]
  i688.epoOutlineEnabled = !!i689[10]
  return i688
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i690 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i691 = data
  var i693 = i691[0]
  var i692 = []
  for(var i = 0; i < i693.length; i += 1) {
    i692.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i693[i + 0]) );
  }
  i690.files = i692
  i690.componentToPrefabIds = i691[1]
  return i690
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i696 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i697 = data
  i696.path = i697[0]
  request.r(i697[1], i697[2], 0, i696, 'unityObject')
  return i696
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i698 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i699 = data
  var i701 = i699[0]
  var i700 = []
  for(var i = 0; i < i701.length; i += 1) {
    i700.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i701[i + 0]) );
  }
  i698.scriptsExecutionOrder = i700
  var i703 = i699[1]
  var i702 = []
  for(var i = 0; i < i703.length; i += 1) {
    i702.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i703[i + 0]) );
  }
  i698.sortingLayers = i702
  var i705 = i699[2]
  var i704 = []
  for(var i = 0; i < i705.length; i += 1) {
    i704.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i705[i + 0]) );
  }
  i698.cullingLayers = i704
  i698.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i699[3], i698.timeSettings)
  i698.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i699[4], i698.physicsSettings)
  i698.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i699[5], i698.physics2DSettings)
  i698.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i699[6], i698.qualitySettings)
  i698.enableRealtimeShadows = !!i699[7]
  i698.enableAutoInstancing = !!i699[8]
  i698.enableStaticBatching = !!i699[9]
  i698.enableDynamicBatching = !!i699[10]
  i698.usePreservativeDynamicBatching = !!i699[11]
  i698.lightmapEncodingQuality = i699[12]
  i698.desiredColorSpace = i699[13]
  var i707 = i699[14]
  var i706 = []
  for(var i = 0; i < i707.length; i += 1) {
    i706.push( i707[i + 0] );
  }
  i698.allTags = i706
  return i698
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i710 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i711 = data
  i710.name = i711[0]
  i710.value = i711[1]
  return i710
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i714 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i715 = data
  i714.id = i715[0]
  i714.name = i715[1]
  i714.value = i715[2]
  return i714
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i718 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i719 = data
  i718.id = i719[0]
  i718.name = i719[1]
  return i718
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i720 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i721 = data
  i720.fixedDeltaTime = i721[0]
  i720.maximumDeltaTime = i721[1]
  i720.timeScale = i721[2]
  i720.maximumParticleTimestep = i721[3]
  return i720
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i722 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i723 = data
  i722.gravity = new pc.Vec3( i723[0], i723[1], i723[2] )
  i722.defaultSolverIterations = i723[3]
  i722.bounceThreshold = i723[4]
  i722.autoSyncTransforms = !!i723[5]
  i722.autoSimulation = !!i723[6]
  var i725 = i723[7]
  var i724 = []
  for(var i = 0; i < i725.length; i += 1) {
    i724.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i725[i + 0]) );
  }
  i722.collisionMatrix = i724
  return i722
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i728 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i729 = data
  i728.enabled = !!i729[0]
  i728.layerId = i729[1]
  i728.otherLayerId = i729[2]
  return i728
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i730 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i731 = data
  request.r(i731[0], i731[1], 0, i730, 'material')
  i730.gravity = new pc.Vec2( i731[2], i731[3] )
  i730.positionIterations = i731[4]
  i730.velocityIterations = i731[5]
  i730.velocityThreshold = i731[6]
  i730.maxLinearCorrection = i731[7]
  i730.maxAngularCorrection = i731[8]
  i730.maxTranslationSpeed = i731[9]
  i730.maxRotationSpeed = i731[10]
  i730.baumgarteScale = i731[11]
  i730.baumgarteTOIScale = i731[12]
  i730.timeToSleep = i731[13]
  i730.linearSleepTolerance = i731[14]
  i730.angularSleepTolerance = i731[15]
  i730.defaultContactOffset = i731[16]
  i730.autoSimulation = !!i731[17]
  i730.queriesHitTriggers = !!i731[18]
  i730.queriesStartInColliders = !!i731[19]
  i730.callbacksOnDisable = !!i731[20]
  i730.reuseCollisionCallbacks = !!i731[21]
  i730.autoSyncTransforms = !!i731[22]
  var i733 = i731[23]
  var i732 = []
  for(var i = 0; i < i733.length; i += 1) {
    i732.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i733[i + 0]) );
  }
  i730.collisionMatrix = i732
  return i730
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i736 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i737 = data
  i736.enabled = !!i737[0]
  i736.layerId = i737[1]
  i736.otherLayerId = i737[2]
  return i736
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i738 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i739 = data
  var i741 = i739[0]
  var i740 = []
  for(var i = 0; i < i741.length; i += 1) {
    i740.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i741[i + 0]) );
  }
  i738.qualityLevels = i740
  var i743 = i739[1]
  var i742 = []
  for(var i = 0; i < i743.length; i += 1) {
    i742.push( i743[i + 0] );
  }
  i738.names = i742
  i738.shadows = i739[2]
  i738.anisotropicFiltering = i739[3]
  i738.antiAliasing = i739[4]
  i738.lodBias = i739[5]
  i738.shadowCascades = i739[6]
  i738.shadowDistance = i739[7]
  i738.shadowmaskMode = i739[8]
  i738.shadowProjection = i739[9]
  i738.shadowResolution = i739[10]
  i738.softParticles = !!i739[11]
  i738.softVegetation = !!i739[12]
  i738.activeColorSpace = i739[13]
  i738.desiredColorSpace = i739[14]
  i738.masterTextureLimit = i739[15]
  i738.maxQueuedFrames = i739[16]
  i738.particleRaycastBudget = i739[17]
  i738.pixelLightCount = i739[18]
  i738.realtimeReflectionProbes = !!i739[19]
  i738.shadowCascade2Split = i739[20]
  i738.shadowCascade4Split = new pc.Vec3( i739[21], i739[22], i739[23] )
  i738.streamingMipmapsActive = !!i739[24]
  i738.vSyncCount = i739[25]
  i738.asyncUploadBufferSize = i739[26]
  i738.asyncUploadTimeSlice = i739[27]
  i738.billboardsFaceCameraPosition = !!i739[28]
  i738.shadowNearPlaneOffset = i739[29]
  i738.streamingMipmapsMemoryBudget = i739[30]
  i738.maximumLODLevel = i739[31]
  i738.streamingMipmapsAddAllCameras = !!i739[32]
  i738.streamingMipmapsMaxLevelReduction = i739[33]
  i738.streamingMipmapsRenderersPerFrame = i739[34]
  i738.resolutionScalingFixedDPIFactor = i739[35]
  i738.streamingMipmapsMaxFileIORequests = i739[36]
  i738.currentQualityLevel = i739[37]
  return i738
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i746 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i747 = data
  request.r(i747[0], i747[1], 0, i746, 'm_ObjectArgument')
  i746.m_ObjectArgumentAssemblyTypeName = i747[2]
  i746.m_IntArgument = i747[3]
  i746.m_FloatArgument = i747[4]
  i746.m_StringArgument = i747[5]
  i746.m_BoolArgument = !!i747[6]
  return i746
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"39":[40],"41":[40],"42":[40],"43":[40],"44":[40],"45":[40],"46":[47],"48":[2],"49":[50],"51":[50],"52":[50],"53":[50],"54":[50],"55":[50],"56":[57],"58":[57],"59":[57],"60":[57],"61":[57],"62":[57],"63":[57],"64":[57],"65":[57],"66":[57],"67":[57],"68":[57],"69":[57],"70":[2],"71":[72],"73":[74],"75":[74],"8":[7],"76":[18],"22":[7],"77":[78],"79":[7],"20":[11,7],"80":[72],"18":[11,7],"81":[82,72],"83":[72,84],"85":[72],"86":[50],"87":[57],"88":[78],"89":[90],"91":[92],"93":[2],"94":[95],"96":[7],"97":[11,7],"98":[72],"99":[11,7],"100":[7],"101":[7],"102":[72,7],"103":[7,11],"104":[105],"106":[105],"107":[105],"108":[7],"109":[7],"10":[8],"12":[11,7],"110":[7],"9":[8],"111":[7],"112":[7],"113":[7],"114":[7],"115":[7],"116":[7],"117":[7],"17":[7],"118":[7],"27":[11,7],"119":[7],"120":[7],"121":[7],"16":[7],"13":[11,7],"122":[7],"123":[5],"124":[5],"6":[5],"125":[5],"126":[2],"127":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","Spine.Unity.SkeletonGraphic","Spine.Unity.SkeletonDataAsset","Spine.Unity.SkeletonSubmeshGraphic","UnityEngine.UI.Button","Level93Scratch","UnityEngine.AudioClip","UnityEngine.AudioSource","UnityEngine.MonoBehaviour","DG.Tweening.DOTweenAnimation","UnityEngine.UI.RawImage","LunaController","LayoutController","UnityEngine.GameObject","AudioController","UnityEngine.Transform","GameController","Level93Gameplay","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","UnityEngine.Material","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.SkeletonRenderer","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "12/02/2026 07:10:10";

Deserializers.lunaDaysRunning = "0.1";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1880";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4367";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, physics2d, prefabs, mecanim-wasm";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.DefaultCompany.2DProject";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "31c683fc-5f06-4d40-a485-18a7421308f6";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"],["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

