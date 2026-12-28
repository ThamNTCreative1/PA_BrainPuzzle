var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i380 = root || request.c( 'UnityEngine.JointSpring' )
  var i381 = data
  i380.spring = i381[0]
  i380.damper = i381[1]
  i380.targetPosition = i381[2]
  return i380
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i382 = root || request.c( 'UnityEngine.JointMotor' )
  var i383 = data
  i382.m_TargetVelocity = i383[0]
  i382.m_Force = i383[1]
  i382.m_FreeSpin = i383[2]
  return i382
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i384 = root || request.c( 'UnityEngine.JointLimits' )
  var i385 = data
  i384.m_Min = i385[0]
  i384.m_Max = i385[1]
  i384.m_Bounciness = i385[2]
  i384.m_BounceMinVelocity = i385[3]
  i384.m_ContactDistance = i385[4]
  i384.minBounce = i385[5]
  i384.maxBounce = i385[6]
  return i384
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i386 = root || request.c( 'UnityEngine.JointDrive' )
  var i387 = data
  i386.m_PositionSpring = i387[0]
  i386.m_PositionDamper = i387[1]
  i386.m_MaximumForce = i387[2]
  i386.m_UseAcceleration = i387[3]
  return i386
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i388 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i389 = data
  i388.m_Spring = i389[0]
  i388.m_Damper = i389[1]
  return i388
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i390 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i391 = data
  i390.m_Limit = i391[0]
  i390.m_Bounciness = i391[1]
  i390.m_ContactDistance = i391[2]
  return i390
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i392 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i393 = data
  i392.m_ExtremumSlip = i393[0]
  i392.m_ExtremumValue = i393[1]
  i392.m_AsymptoteSlip = i393[2]
  i392.m_AsymptoteValue = i393[3]
  i392.m_Stiffness = i393[4]
  return i392
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i394 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i395 = data
  i394.m_LowerAngle = i395[0]
  i394.m_UpperAngle = i395[1]
  return i394
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i396 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i397 = data
  i396.m_MotorSpeed = i397[0]
  i396.m_MaximumMotorTorque = i397[1]
  return i396
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i398 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i399 = data
  i398.m_DampingRatio = i399[0]
  i398.m_Frequency = i399[1]
  i398.m_Angle = i399[2]
  return i398
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i400 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i401 = data
  i400.m_LowerTranslation = i401[0]
  i400.m_UpperTranslation = i401[1]
  return i400
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i402 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i403 = data
  i402.name = i403[0]
  i402.width = i403[1]
  i402.height = i403[2]
  i402.mipmapCount = i403[3]
  i402.anisoLevel = i403[4]
  i402.filterMode = i403[5]
  i402.hdr = !!i403[6]
  i402.format = i403[7]
  i402.wrapMode = i403[8]
  i402.alphaIsTransparency = !!i403[9]
  i402.alphaSource = i403[10]
  i402.graphicsFormat = i403[11]
  i402.sRGBTexture = !!i403[12]
  i402.desiredColorSpace = i403[13]
  i402.wrapU = i403[14]
  i402.wrapV = i403[15]
  return i402
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i404 = root || new pc.UnityMaterial()
  var i405 = data
  i404.name = i405[0]
  request.r(i405[1], i405[2], 0, i404, 'shader')
  i404.renderQueue = i405[3]
  i404.enableInstancing = !!i405[4]
  var i407 = i405[5]
  var i406 = []
  for(var i = 0; i < i407.length; i += 1) {
    i406.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i407[i + 0]) );
  }
  i404.floatParameters = i406
  var i409 = i405[6]
  var i408 = []
  for(var i = 0; i < i409.length; i += 1) {
    i408.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i409[i + 0]) );
  }
  i404.colorParameters = i408
  var i411 = i405[7]
  var i410 = []
  for(var i = 0; i < i411.length; i += 1) {
    i410.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i411[i + 0]) );
  }
  i404.vectorParameters = i410
  var i413 = i405[8]
  var i412 = []
  for(var i = 0; i < i413.length; i += 1) {
    i412.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i413[i + 0]) );
  }
  i404.textureParameters = i412
  var i415 = i405[9]
  var i414 = []
  for(var i = 0; i < i415.length; i += 1) {
    i414.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i415[i + 0]) );
  }
  i404.materialFlags = i414
  return i404
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i418 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i419 = data
  i418.name = i419[0]
  i418.value = i419[1]
  return i418
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i423 = data
  i422.name = i423[0]
  i422.value = new pc.Color(i423[1], i423[2], i423[3], i423[4])
  return i422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i426 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i427 = data
  i426.name = i427[0]
  i426.value = new pc.Vec4( i427[1], i427[2], i427[3], i427[4] )
  return i426
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i430 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i431 = data
  i430.name = i431[0]
  request.r(i431[1], i431[2], 0, i430, 'value')
  return i430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i435 = data
  i434.name = i435[0]
  i434.enabled = !!i435[1]
  return i434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i436 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i437 = data
  i436.name = i437[0]
  i436.index = i437[1]
  i436.startup = !!i437[2]
  return i436
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i438 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i439 = data
  i438.aspect = i439[0]
  i438.orthographic = !!i439[1]
  i438.orthographicSize = i439[2]
  i438.backgroundColor = new pc.Color(i439[3], i439[4], i439[5], i439[6])
  i438.nearClipPlane = i439[7]
  i438.farClipPlane = i439[8]
  i438.fieldOfView = i439[9]
  i438.depth = i439[10]
  i438.clearFlags = i439[11]
  i438.cullingMask = i439[12]
  i438.rect = i439[13]
  request.r(i439[14], i439[15], 0, i438, 'targetTexture')
  i438.usePhysicalProperties = !!i439[16]
  i438.focalLength = i439[17]
  i438.sensorSize = new pc.Vec2( i439[18], i439[19] )
  i438.lensShift = new pc.Vec2( i439[20], i439[21] )
  i438.gateFit = i439[22]
  i438.commandBufferCount = i439[23]
  i438.cameraType = i439[24]
  i438.enabled = !!i439[25]
  return i438
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i440 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i441 = data
  i440.name = i441[0]
  i440.tagId = i441[1]
  i440.enabled = !!i441[2]
  i440.isStatic = !!i441[3]
  i440.layer = i441[4]
  return i440
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i442 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i443 = data
  request.r(i443[0], i443[1], 0, i442, 'm_FirstSelected')
  i442.m_sendNavigationEvents = !!i443[2]
  i442.m_DragThreshold = i443[3]
  return i442
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i444 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i445 = data
  i444.m_HorizontalAxis = i445[0]
  i444.m_VerticalAxis = i445[1]
  i444.m_SubmitButton = i445[2]
  i444.m_CancelButton = i445[3]
  i444.m_InputActionsPerSecond = i445[4]
  i444.m_RepeatDelay = i445[5]
  i444.m_ForceModuleActive = !!i445[6]
  i444.m_SendPointerHoverToParent = !!i445[7]
  return i444
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i447 = data
  i446.pivot = new pc.Vec2( i447[0], i447[1] )
  i446.anchorMin = new pc.Vec2( i447[2], i447[3] )
  i446.anchorMax = new pc.Vec2( i447[4], i447[5] )
  i446.sizeDelta = new pc.Vec2( i447[6], i447[7] )
  i446.anchoredPosition3D = new pc.Vec3( i447[8], i447[9], i447[10] )
  i446.rotation = new pc.Quat(i447[11], i447[12], i447[13], i447[14])
  i446.scale = new pc.Vec3( i447[15], i447[16], i447[17] )
  return i446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i448 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i449 = data
  i448.planeDistance = i449[0]
  i448.referencePixelsPerUnit = i449[1]
  i448.isFallbackOverlay = !!i449[2]
  i448.renderMode = i449[3]
  i448.renderOrder = i449[4]
  i448.sortingLayerName = i449[5]
  i448.sortingOrder = i449[6]
  i448.scaleFactor = i449[7]
  request.r(i449[8], i449[9], 0, i448, 'worldCamera')
  i448.overrideSorting = !!i449[10]
  i448.pixelPerfect = !!i449[11]
  i448.targetDisplay = i449[12]
  i448.overridePixelPerfect = !!i449[13]
  i448.enabled = !!i449[14]
  return i448
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i450 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i451 = data
  i450.m_UiScaleMode = i451[0]
  i450.m_ReferencePixelsPerUnit = i451[1]
  i450.m_ScaleFactor = i451[2]
  i450.m_ReferenceResolution = new pc.Vec2( i451[3], i451[4] )
  i450.m_ScreenMatchMode = i451[5]
  i450.m_MatchWidthOrHeight = i451[6]
  i450.m_PhysicalUnit = i451[7]
  i450.m_FallbackScreenDPI = i451[8]
  i450.m_DefaultSpriteDPI = i451[9]
  i450.m_DynamicPixelsPerUnit = i451[10]
  i450.m_PresetInfoIsWorld = !!i451[11]
  return i450
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i452 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i453 = data
  i452.m_IgnoreReversedGraphics = !!i453[0]
  i452.m_BlockingObjects = i453[1]
  i452.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i453[2] )
  return i452
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i454 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i455 = data
  i454.cullTransparentMesh = !!i455[0]
  return i454
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i456 = root || request.c( 'UnityEngine.UI.Image' )
  var i457 = data
  request.r(i457[0], i457[1], 0, i456, 'm_Sprite')
  i456.m_Type = i457[2]
  i456.m_PreserveAspect = !!i457[3]
  i456.m_FillCenter = !!i457[4]
  i456.m_FillMethod = i457[5]
  i456.m_FillAmount = i457[6]
  i456.m_FillClockwise = !!i457[7]
  i456.m_FillOrigin = i457[8]
  i456.m_UseSpriteMesh = !!i457[9]
  i456.m_PixelsPerUnitMultiplier = i457[10]
  request.r(i457[11], i457[12], 0, i456, 'm_Material')
  i456.m_Maskable = !!i457[13]
  i456.m_Color = new pc.Color(i457[14], i457[15], i457[16], i457[17])
  i456.m_RaycastTarget = !!i457[18]
  i456.m_RaycastPadding = new pc.Vec4( i457[19], i457[20], i457[21], i457[22] )
  return i456
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i458 = root || request.c( 'UnityEngine.UI.Text' )
  var i459 = data
  i458.m_FontData = request.d('UnityEngine.UI.FontData', i459[0], i458.m_FontData)
  i458.m_Text = i459[1]
  request.r(i459[2], i459[3], 0, i458, 'm_Material')
  i458.m_Maskable = !!i459[4]
  i458.m_Color = new pc.Color(i459[5], i459[6], i459[7], i459[8])
  i458.m_RaycastTarget = !!i459[9]
  i458.m_RaycastPadding = new pc.Vec4( i459[10], i459[11], i459[12], i459[13] )
  return i458
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i460 = root || request.c( 'UnityEngine.UI.FontData' )
  var i461 = data
  request.r(i461[0], i461[1], 0, i460, 'm_Font')
  i460.m_FontSize = i461[2]
  i460.m_FontStyle = i461[3]
  i460.m_BestFit = !!i461[4]
  i460.m_MinSize = i461[5]
  i460.m_MaxSize = i461[6]
  i460.m_Alignment = i461[7]
  i460.m_AlignByGeometry = !!i461[8]
  i460.m_RichText = !!i461[9]
  i460.m_HorizontalOverflow = i461[10]
  i460.m_VerticalOverflow = i461[11]
  i460.m_LineSpacing = i461[12]
  return i460
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i462 = root || request.c( 'UnityEngine.UI.Slider' )
  var i463 = data
  request.r(i463[0], i463[1], 0, i462, 'm_FillRect')
  request.r(i463[2], i463[3], 0, i462, 'm_HandleRect')
  i462.m_Direction = i463[4]
  i462.m_MinValue = i463[5]
  i462.m_MaxValue = i463[6]
  i462.m_WholeNumbers = !!i463[7]
  i462.m_Value = i463[8]
  i462.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i463[9], i462.m_OnValueChanged)
  i462.m_Navigation = request.d('UnityEngine.UI.Navigation', i463[10], i462.m_Navigation)
  i462.m_Transition = i463[11]
  i462.m_Colors = request.d('UnityEngine.UI.ColorBlock', i463[12], i462.m_Colors)
  i462.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i463[13], i462.m_SpriteState)
  i462.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i463[14], i462.m_AnimationTriggers)
  i462.m_Interactable = !!i463[15]
  request.r(i463[16], i463[17], 0, i462, 'm_TargetGraphic')
  return i462
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i464 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i465 = data
  i464.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i465[0], i464.m_PersistentCalls)
  return i464
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i466 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i467 = data
  var i469 = i467[0]
  var i468 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i469.length; i += 1) {
    i468.add(request.d('UnityEngine.Events.PersistentCall', i469[i + 0]));
  }
  i466.m_Calls = i468
  return i466
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i472 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i473 = data
  request.r(i473[0], i473[1], 0, i472, 'm_Target')
  i472.m_TargetAssemblyTypeName = i473[2]
  i472.m_MethodName = i473[3]
  i472.m_Mode = i473[4]
  i472.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i473[5], i472.m_Arguments)
  i472.m_CallState = i473[6]
  return i472
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i474 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i475 = data
  i474.m_Mode = i475[0]
  i474.m_WrapAround = !!i475[1]
  request.r(i475[2], i475[3], 0, i474, 'm_SelectOnUp')
  request.r(i475[4], i475[5], 0, i474, 'm_SelectOnDown')
  request.r(i475[6], i475[7], 0, i474, 'm_SelectOnLeft')
  request.r(i475[8], i475[9], 0, i474, 'm_SelectOnRight')
  return i474
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i476 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i477 = data
  i476.m_NormalColor = new pc.Color(i477[0], i477[1], i477[2], i477[3])
  i476.m_HighlightedColor = new pc.Color(i477[4], i477[5], i477[6], i477[7])
  i476.m_PressedColor = new pc.Color(i477[8], i477[9], i477[10], i477[11])
  i476.m_SelectedColor = new pc.Color(i477[12], i477[13], i477[14], i477[15])
  i476.m_DisabledColor = new pc.Color(i477[16], i477[17], i477[18], i477[19])
  i476.m_ColorMultiplier = i477[20]
  i476.m_FadeDuration = i477[21]
  return i476
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i478 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i479 = data
  request.r(i479[0], i479[1], 0, i478, 'm_HighlightedSprite')
  request.r(i479[2], i479[3], 0, i478, 'm_PressedSprite')
  request.r(i479[4], i479[5], 0, i478, 'm_SelectedSprite')
  request.r(i479[6], i479[7], 0, i478, 'm_DisabledSprite')
  return i478
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i480 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i481 = data
  i480.m_NormalTrigger = i481[0]
  i480.m_HighlightedTrigger = i481[1]
  i480.m_PressedTrigger = i481[2]
  i480.m_SelectedTrigger = i481[3]
  i480.m_DisabledTrigger = i481[4]
  return i480
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i482 = root || request.c( 'UnityEngine.UI.Mask' )
  var i483 = data
  i482.m_ShowMaskGraphic = !!i483[0]
  return i482
}

Deserializers["DriveGameController"] = function (request, data, root) {
  var i484 = root || request.c( 'DriveGameController' )
  var i485 = data
  request.r(i485[0], i485[1], 0, i484, 'LevelRoot')
  request.r(i485[2], i485[3], 0, i484, 'DragLayer')
  var i487 = i485[4]
  var i486 = new (System.Collections.Generic.List$1(Bridge.ns('DriveStep')))
  for(var i = 0; i < i487.length; i += 1) {
    i486.add(request.d('DriveStep', i487[i + 0]));
  }
  i484.Steps = i486
  i484.ReturnTime = i485[5]
  i484.BaseSkin = i485[6]
  i484.StrictOrder = !!i485[7]
  request.r(i485[8], i485[9], 0, i484, 'CurrentStepText')
  request.r(i485[10], i485[11], 0, i484, 'MaxStepText')
  request.r(i485[12], i485[13], 0, i484, 'Slider')
  i484.FillSliderByProgress = !!i485[14]
  request.r(i485[15], i485[16], 0, i484, 'WinFrame')
  request.r(i485[17], i485[18], 0, i484, 'FailFrame')
  i484.WinDelay = i485[19]
  i484.FailDelay = i485[20]
  request.r(i485[21], i485[22], 0, i484, 'HintButton')
  request.r(i485[23], i485[24], 0, i484, 'HintCountText')
  i484.HintCount = i485[25]
  request.r(i485[26], i485[27], 0, i484, 'Hand')
  i484.TutorialStepIndex = i485[28]
  request.r(i485[29], i485[30], 0, i484, 'DefaultPickupSfx')
  i484.ComicBlockTime = i485[31]
  i484.ComicChatDelays = i485[32]
  i484.ComicBgFade = i485[33]
  i484.ComicChatPop = i485[34]
  i484.ComicEndDelay = i485[35]
  i484.WinNoComicTime = i485[36]
  return i484
}

Deserializers["DriveStep"] = function (request, data, root) {
  var i490 = root || request.c( 'DriveStep' )
  var i491 = data
  i490.Name = i491[0]
  i490.IsTap = !!i491[1]
  request.r(i491[2], i491[3], 0, i490, 'Drag')
  request.r(i491[4], i491[5], 0, i490, 'Target')
  i490.LockTime = i491[6]
  var i493 = i491[7]
  var i492 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i493.length; i += 2) {
  request.r(i493[i + 0], i493[i + 1], 1, i492, '')
  }
  i490.ShowWhileDragging = i492
  var i495 = i491[8]
  var i494 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i495.length; i += 2) {
  request.r(i495[i + 0], i495[i + 1], 1, i494, '')
  }
  i490.HideWhileDragging = i494
  var i497 = i491[9]
  var i496 = new (System.Collections.Generic.List$1(Bridge.ns('DriveToggle')))
  for(var i = 0; i < i497.length; i += 1) {
    i496.add(request.d('DriveToggle', i497[i + 0]));
  }
  i490.Toggles = i496
  var i499 = i491[10]
  var i498 = new (System.Collections.Generic.List$1(Bridge.ns('DriveAnim')))
  for(var i = 0; i < i499.length; i += 1) {
    i498.add(request.d('DriveAnim', i499[i + 0]));
  }
  i490.Anims = i498
  var i501 = i491[11]
  var i500 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSkinPart')))
  for(var i = 0; i < i501.length; i += 1) {
    i500.add(request.d('DriveSkinPart', i501[i + 0]));
  }
  i490.SkinParts = i500
  var i503 = i491[12]
  var i502 = new (System.Collections.Generic.List$1(Bridge.ns('DriveFade')))
  for(var i = 0; i < i503.length; i += 1) {
    i502.add(request.d('DriveFade', i503[i + 0]));
  }
  i490.Fades = i502
  var i505 = i491[13]
  var i504 = new (System.Collections.Generic.List$1(Bridge.ns('DriveMove')))
  for(var i = 0; i < i505.length; i += 1) {
    i504.add(request.d('DriveMove', i505[i + 0]));
  }
  i490.Moves = i504
  var i507 = i491[14]
  var i506 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSfx')))
  for(var i = 0; i < i507.length; i += 1) {
    i506.add(request.d('DriveSfx', i507[i + 0]));
  }
  i490.Sfx = i506
  return i490
}

Deserializers["DriveToggle"] = function (request, data, root) {
  var i512 = root || request.c( 'DriveToggle' )
  var i513 = data
  request.r(i513[0], i513[1], 0, i512, 'Target')
  i512.On = !!i513[2]
  i512.Delay = i513[3]
  return i512
}

Deserializers["DriveAnim"] = function (request, data, root) {
  var i516 = root || request.c( 'DriveAnim' )
  var i517 = data
  request.r(i517[0], i517[1], 0, i516, 'Skeleton')
  i516.Delay = i517[2]
  i516.Anim = i517[3]
  i516.Time = i517[4]
  i516.Then = i517[5]
  i516.ThenTime = i517[6]
  i516.Next = i517[7]
  return i516
}

Deserializers["DriveSkinPart"] = function (request, data, root) {
  var i520 = root || request.c( 'DriveSkinPart' )
  var i521 = data
  request.r(i521[0], i521[1], 0, i520, 'Skeleton')
  i520.Part = i521[2]
  i520.Wear = !!i521[3]
  i520.Delay = i521[4]
  return i520
}

Deserializers["DriveFade"] = function (request, data, root) {
  var i524 = root || request.c( 'DriveFade' )
  var i525 = data
  request.r(i525[0], i525[1], 0, i524, 'Target')
  i524.Delay = i525[2]
  i524.Duration = i525[3]
  return i524
}

Deserializers["DriveMove"] = function (request, data, root) {
  var i528 = root || request.c( 'DriveMove' )
  var i529 = data
  request.r(i529[0], i529[1], 0, i528, 'Target')
  i528.Delay = i529[2]
  i528.To = new pc.Vec2( i529[3], i529[4] )
  i528.Duration = i529[5]
  i528.Ease = i529[6]
  return i528
}

Deserializers["DriveSfx"] = function (request, data, root) {
  var i532 = root || request.c( 'DriveSfx' )
  var i533 = data
  request.r(i533[0], i533[1], 0, i532, 'Clip')
  i532.Delay = i533[2]
  return i532
}

Deserializers["UnityEngine.UI.RectMask2D"] = function (request, data, root) {
  var i534 = root || request.c( 'UnityEngine.UI.RectMask2D' )
  var i535 = data
  i534.m_Padding = new pc.Vec4( i535[0], i535[1], i535[2], i535[3] )
  i534.m_Softness = new pc.Vec2( i535[4], i535[5] )
  return i534
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i536 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i537 = data
  request.r(i537[0], i537[1], 0, i536, 'skeletonDataAsset')
  request.r(i537[2], i537[3], 0, i536, 'additiveMaterial')
  request.r(i537[4], i537[5], 0, i536, 'multiplyMaterial')
  request.r(i537[6], i537[7], 0, i536, 'screenMaterial')
  i536.forceAdditiveMaterial = !!i537[8]
  i536.initialSkinName = i537[9]
  i536.initialFlipX = !!i537[10]
  i536.initialFlipY = !!i537[11]
  i536.startingAnimation = i537[12]
  i536.startingLoop = !!i537[13]
  i536.timeScale = i537[14]
  i536.freeze = !!i537[15]
  i536.layoutScaleMode = i537[16]
  i536.updateWhenInvisible = i537[17]
  i536.allowMultipleCanvasRenderers = !!i537[18]
  var i539 = i537[19]
  var i538 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i539.length; i += 2) {
  request.r(i539[i + 0], i539[i + 1], 1, i538, '')
  }
  i536.canvasRenderers = i538
  i536.enableSeparatorSlots = !!i537[20]
  i536.updateSeparatorPartLocation = !!i537[21]
  i536.updateSeparatorPartScale = !!i537[22]
  i536.disableMeshAssignmentOnOverride = !!i537[23]
  i536.m_SkeletonColor = new pc.Color(i537[24], i537[25], i537[26], i537[27])
  i536.referenceSize = new pc.Vec2( i537[28], i537[29] )
  i536.pivotOffset = new pc.Vec2( i537[30], i537[31] )
  i536.referenceScale = i537[32]
  i536.layoutScale = i537[33]
  i536.rectTransformSize = new pc.Vec2( i537[34], i537[35] )
  i536.editReferenceRect = !!i537[36]
  var i541 = i537[37]
  var i540 = []
  for(var i = 0; i < i541.length; i += 1) {
    i540.push( i541[i + 0] );
  }
  i536.separatorSlotNames = i540
  var i543 = i537[38]
  var i542 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i543.length; i += 2) {
  request.r(i543[i + 0], i543[i + 1], 1, i542, '')
  }
  i536.separatorParts = i542
  i536.physicsPositionInheritanceFactor = new pc.Vec2( i537[39], i537[40] )
  i536.physicsRotationInheritanceFactor = i537[41]
  request.r(i537[42], i537[43], 0, i536, 'physicsMovementRelativeTo')
  i536.meshGenerator = request.d('Spine.Unity.MeshGenerator', i537[44], i536.meshGenerator)
  i536.updateTiming = i537[45]
  i536.unscaledTime = !!i537[46]
  request.r(i537[47], i537[48], 0, i536, 'm_Material')
  i536.m_Maskable = !!i537[49]
  i536.m_Color = new pc.Color(i537[50], i537[51], i537[52], i537[53])
  i536.m_RaycastTarget = !!i537[54]
  i536.m_RaycastPadding = new pc.Vec4( i537[55], i537[56], i537[57], i537[58] )
  return i536
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i550 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i551 = data
  i550.settings = request.d('Spine.Unity.MeshGenerator+Settings', i551[0], i550.settings)
  return i550
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i552 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i553 = data
  i552.useClipping = !!i553[0]
  i552.zSpacing = i553[1]
  i552.tintBlack = !!i553[2]
  i552.canvasGroupCompatible = !!i553[3]
  i552.pmaVertexColors = !!i553[4]
  i552.addNormals = !!i553[5]
  i552.calculateTangents = !!i553[6]
  i552.immutableTriangles = !!i553[7]
  return i552
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i554 = root || request.c( 'UnityEngine.UI.Button' )
  var i555 = data
  i554.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i555[0], i554.m_OnClick)
  i554.m_Navigation = request.d('UnityEngine.UI.Navigation', i555[1], i554.m_Navigation)
  i554.m_Transition = i555[2]
  i554.m_Colors = request.d('UnityEngine.UI.ColorBlock', i555[3], i554.m_Colors)
  i554.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i555[4], i554.m_SpriteState)
  i554.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i555[5], i554.m_AnimationTriggers)
  i554.m_Interactable = !!i555[6]
  request.r(i555[7], i555[8], 0, i554, 'm_TargetGraphic')
  return i554
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i556 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i557 = data
  i556.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i557[0], i556.m_PersistentCalls)
  return i556
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i558 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i559 = data
  i558.targetIsSelf = !!i559[0]
  request.r(i559[1], i559[2], 0, i558, 'targetGO')
  i558.tweenTargetIsTargetGO = !!i559[3]
  i558.delay = i559[4]
  i558.duration = i559[5]
  i558.easeType = i559[6]
  i558.easeCurve = new pc.AnimationCurve( { keys_flow: i559[7] } )
  i558.loopType = i559[8]
  i558.loops = i559[9]
  i558.id = i559[10]
  i558.isRelative = !!i559[11]
  i558.isFrom = !!i559[12]
  i558.isIndependentUpdate = !!i559[13]
  i558.autoKill = !!i559[14]
  i558.autoGenerate = !!i559[15]
  i558.isActive = !!i559[16]
  i558.isValid = !!i559[17]
  request.r(i559[18], i559[19], 0, i558, 'target')
  i558.animationType = i559[20]
  i558.targetType = i559[21]
  i558.forcedTargetType = i559[22]
  i558.autoPlay = !!i559[23]
  i558.useTargetAsV3 = !!i559[24]
  i558.endValueFloat = i559[25]
  i558.endValueV3 = new pc.Vec3( i559[26], i559[27], i559[28] )
  i558.endValueV2 = new pc.Vec2( i559[29], i559[30] )
  i558.endValueColor = new pc.Color(i559[31], i559[32], i559[33], i559[34])
  i558.endValueString = i559[35]
  i558.endValueRect = UnityEngine.Rect.MinMaxRect(i559[36], i559[37], i559[38], i559[39])
  request.r(i559[40], i559[41], 0, i558, 'endValueTransform')
  i558.optionalBool0 = !!i559[42]
  i558.optionalBool1 = !!i559[43]
  i558.optionalFloat0 = i559[44]
  i558.optionalInt0 = i559[45]
  i558.optionalRotationMode = i559[46]
  i558.optionalScrambleMode = i559[47]
  i558.optionalShakeRandomnessMode = i559[48]
  i558.optionalString = i559[49]
  i558.updateType = i559[50]
  i558.isSpeedBased = !!i559[51]
  i558.hasOnStart = !!i559[52]
  i558.hasOnPlay = !!i559[53]
  i558.hasOnUpdate = !!i559[54]
  i558.hasOnStepComplete = !!i559[55]
  i558.hasOnComplete = !!i559[56]
  i558.hasOnTweenCreated = !!i559[57]
  i558.hasOnRewind = !!i559[58]
  i558.onStart = request.d('UnityEngine.Events.UnityEvent', i559[59], i558.onStart)
  i558.onPlay = request.d('UnityEngine.Events.UnityEvent', i559[60], i558.onPlay)
  i558.onUpdate = request.d('UnityEngine.Events.UnityEvent', i559[61], i558.onUpdate)
  i558.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i559[62], i558.onStepComplete)
  i558.onComplete = request.d('UnityEngine.Events.UnityEvent', i559[63], i558.onComplete)
  i558.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i559[64], i558.onTweenCreated)
  i558.onRewind = request.d('UnityEngine.Events.UnityEvent', i559[65], i558.onRewind)
  return i558
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i560 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i561 = data
  i560.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i561[0], i560.m_PersistentCalls)
  return i560
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i562 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i563 = data
  request.r(i563[0], i563[1], 0, i562, 'clip')
  request.r(i563[2], i563[3], 0, i562, 'outputAudioMixerGroup')
  i562.playOnAwake = !!i563[4]
  i562.loop = !!i563[5]
  i562.time = i563[6]
  i562.volume = i563[7]
  i562.pitch = i563[8]
  i562.enabled = !!i563[9]
  return i562
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i564 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i565 = data
  request.r(i565[0], i565[1], 0, i564, 'm_ObjectArgument')
  i564.m_ObjectArgumentAssemblyTypeName = i565[2]
  i564.m_IntArgument = i565[3]
  i564.m_FloatArgument = i565[4]
  i564.m_StringArgument = i565[5]
  i564.m_BoolArgument = !!i565[6]
  return i564
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i566 = root || request.c( 'LayoutController' )
  var i567 = data
  request.r(i567[0], i567[1], 0, i566, 'CTA')
  i566.hide = !!i567[2]
  return i566
}

Deserializers["AudioController"] = function (request, data, root) {
  var i568 = root || request.c( 'AudioController' )
  var i569 = data
  request.r(i569[0], i569[1], 0, i568, 'BGM')
  request.r(i569[2], i569[3], 0, i568, 'musicSource')
  request.r(i569[4], i569[5], 0, i568, 'SFXPool')
  return i568
}

Deserializers["LunaController"] = function (request, data, root) {
  var i570 = root || request.c( 'LunaController' )
  var i571 = data
  i570.TimePlay = i571[0]
  i570.CountPlay = i571[1]
  i570.BGColor = new pc.Color(i571[2], i571[3], i571[4], i571[5])
  i570.GameBGColor = new pc.Color(i571[6], i571[7], i571[8], i571[9])
  i570.LevelTextColor = new pc.Color(i571[10], i571[11], i571[12], i571[13])
  i570.TitleTextColor = new pc.Color(i571[14], i571[15], i571[16], i571[17])
  i570.SubBGColor = new pc.Color(i571[18], i571[19], i571[20], i571[21])
  request.r(i571[22], i571[23], 0, i570, 'time')
  request.r(i571[24], i571[25], 0, i570, 'BGImage')
  request.r(i571[26], i571[27], 0, i570, 'GameBGImage')
  request.r(i571[28], i571[29], 0, i570, 'levelText')
  request.r(i571[30], i571[31], 0, i570, 'titleText')
  request.r(i571[32], i571[33], 0, i570, 'subBG')
  request.r(i571[34], i571[35], 0, i570, 'endCard')
  var i573 = i571[36]
  var i572 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i573.length; i += 2) {
  request.r(i573[i + 0], i573[i + 1], 1, i572, '')
  }
  i570.CTA = i572
  i570.count = i571[37]
  return i570
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i576 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i577 = data
  i576.ambientIntensity = i577[0]
  i576.reflectionIntensity = i577[1]
  i576.ambientMode = i577[2]
  i576.ambientLight = new pc.Color(i577[3], i577[4], i577[5], i577[6])
  i576.ambientSkyColor = new pc.Color(i577[7], i577[8], i577[9], i577[10])
  i576.ambientGroundColor = new pc.Color(i577[11], i577[12], i577[13], i577[14])
  i576.ambientEquatorColor = new pc.Color(i577[15], i577[16], i577[17], i577[18])
  i576.fogColor = new pc.Color(i577[19], i577[20], i577[21], i577[22])
  i576.fogEndDistance = i577[23]
  i576.fogStartDistance = i577[24]
  i576.fogDensity = i577[25]
  i576.fog = !!i577[26]
  request.r(i577[27], i577[28], 0, i576, 'skybox')
  i576.fogMode = i577[29]
  var i579 = i577[30]
  var i578 = []
  for(var i = 0; i < i579.length; i += 1) {
    i578.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i579[i + 0]) );
  }
  i576.lightmaps = i578
  i576.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i577[31], i576.lightProbes)
  i576.lightmapsMode = i577[32]
  i576.mixedBakeMode = i577[33]
  i576.environmentLightingMode = i577[34]
  i576.ambientProbe = new pc.SphericalHarmonicsL2(i577[35])
  request.r(i577[36], i577[37], 0, i576, 'customReflection')
  request.r(i577[38], i577[39], 0, i576, 'defaultReflection')
  i576.defaultReflectionMode = i577[40]
  i576.defaultReflectionResolution = i577[41]
  i576.sunLightObjectId = i577[42]
  i576.pixelLightCount = i577[43]
  i576.defaultReflectionHDR = !!i577[44]
  i576.hasLightDataAsset = !!i577[45]
  i576.hasManualGenerate = !!i577[46]
  return i576
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i582 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i583 = data
  request.r(i583[0], i583[1], 0, i582, 'lightmapColor')
  request.r(i583[2], i583[3], 0, i582, 'lightmapDirection')
  request.r(i583[4], i583[5], 0, i582, 'shadowMask')
  return i582
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i584 = root || new UnityEngine.LightProbes()
  var i585 = data
  return i584
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i593 = data
  var i595 = i593[0]
  var i594 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i595.length; i += 1) {
    i594.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i595[i + 0]));
  }
  i592.ShaderCompilationErrors = i594
  i592.name = i593[1]
  i592.guid = i593[2]
  var i597 = i593[3]
  var i596 = []
  for(var i = 0; i < i597.length; i += 1) {
    i596.push( i597[i + 0] );
  }
  i592.shaderDefinedKeywords = i596
  var i599 = i593[4]
  var i598 = []
  for(var i = 0; i < i599.length; i += 1) {
    i598.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i599[i + 0]) );
  }
  i592.passes = i598
  var i601 = i593[5]
  var i600 = []
  for(var i = 0; i < i601.length; i += 1) {
    i600.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i601[i + 0]) );
  }
  i592.usePasses = i600
  var i603 = i593[6]
  var i602 = []
  for(var i = 0; i < i603.length; i += 1) {
    i602.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i603[i + 0]) );
  }
  i592.defaultParameterValues = i602
  request.r(i593[7], i593[8], 0, i592, 'unityFallbackShader')
  i592.readDepth = !!i593[9]
  i592.hasDepthOnlyPass = !!i593[10]
  i592.isCreatedByShaderGraph = !!i593[11]
  i592.disableBatching = !!i593[12]
  i592.compiled = !!i593[13]
  return i592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i606 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i607 = data
  i606.shaderName = i607[0]
  i606.errorMessage = i607[1]
  return i606
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i610 = root || new pc.UnityShaderPass()
  var i611 = data
  i610.id = i611[0]
  i610.subShaderIndex = i611[1]
  i610.name = i611[2]
  i610.passType = i611[3]
  i610.grabPassTextureName = i611[4]
  i610.usePass = !!i611[5]
  i610.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i611[6], i610.zTest)
  i610.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i611[7], i610.zWrite)
  i610.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i611[8], i610.culling)
  i610.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i611[9], i610.blending)
  i610.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i611[10], i610.alphaBlending)
  i610.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i611[11], i610.colorWriteMask)
  i610.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i611[12], i610.offsetUnits)
  i610.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i611[13], i610.offsetFactor)
  i610.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i611[14], i610.stencilRef)
  i610.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i611[15], i610.stencilReadMask)
  i610.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i611[16], i610.stencilWriteMask)
  i610.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i611[17], i610.stencilOp)
  i610.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i611[18], i610.stencilOpFront)
  i610.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i611[19], i610.stencilOpBack)
  var i613 = i611[20]
  var i612 = []
  for(var i = 0; i < i613.length; i += 1) {
    i612.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i613[i + 0]) );
  }
  i610.tags = i612
  var i615 = i611[21]
  var i614 = []
  for(var i = 0; i < i615.length; i += 1) {
    i614.push( i615[i + 0] );
  }
  i610.passDefinedKeywords = i614
  var i617 = i611[22]
  var i616 = []
  for(var i = 0; i < i617.length; i += 1) {
    i616.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i617[i + 0]) );
  }
  i610.passDefinedKeywordGroups = i616
  var i619 = i611[23]
  var i618 = []
  for(var i = 0; i < i619.length; i += 1) {
    i618.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i619[i + 0]) );
  }
  i610.variants = i618
  var i621 = i611[24]
  var i620 = []
  for(var i = 0; i < i621.length; i += 1) {
    i620.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i621[i + 0]) );
  }
  i610.excludedVariants = i620
  i610.hasDepthReader = !!i611[25]
  return i610
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i622 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i623 = data
  i622.val = i623[0]
  i622.name = i623[1]
  return i622
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i624 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i625 = data
  i624.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i625[0], i624.src)
  i624.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i625[1], i624.dst)
  i624.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i625[2], i624.op)
  return i624
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i626 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i627 = data
  i626.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i627[0], i626.pass)
  i626.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i627[1], i626.fail)
  i626.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i627[2], i626.zFail)
  i626.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i627[3], i626.comp)
  return i626
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i630 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i631 = data
  i630.name = i631[0]
  i630.value = i631[1]
  return i630
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i634 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i635 = data
  var i637 = i635[0]
  var i636 = []
  for(var i = 0; i < i637.length; i += 1) {
    i636.push( i637[i + 0] );
  }
  i634.keywords = i636
  i634.hasDiscard = !!i635[1]
  return i634
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i640 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i641 = data
  i640.passId = i641[0]
  i640.subShaderIndex = i641[1]
  var i643 = i641[2]
  var i642 = []
  for(var i = 0; i < i643.length; i += 1) {
    i642.push( i643[i + 0] );
  }
  i640.keywords = i642
  i640.vertexProgram = i641[3]
  i640.fragmentProgram = i641[4]
  i640.exportedForWebGl2 = !!i641[5]
  i640.readDepth = !!i641[6]
  return i640
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i646 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i647 = data
  request.r(i647[0], i647[1], 0, i646, 'shader')
  i646.pass = i647[2]
  return i646
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i650 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i651 = data
  i650.name = i651[0]
  i650.type = i651[1]
  i650.value = new pc.Vec4( i651[2], i651[3], i651[4], i651[5] )
  i650.textureValue = i651[6]
  i650.shaderPropertyFlag = i651[7]
  return i650
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i652 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i653 = data
  i652.name = i653[0]
  request.r(i653[1], i653[2], 0, i652, 'texture')
  i652.aabb = i653[3]
  i652.vertices = i653[4]
  i652.triangles = i653[5]
  i652.textureRect = UnityEngine.Rect.MinMaxRect(i653[6], i653[7], i653[8], i653[9])
  i652.packedRect = UnityEngine.Rect.MinMaxRect(i653[10], i653[11], i653[12], i653[13])
  i652.border = new pc.Vec4( i653[14], i653[15], i653[16], i653[17] )
  i652.transparency = i653[18]
  i652.bounds = i653[19]
  i652.pixelsPerUnit = i653[20]
  i652.textureWidth = i653[21]
  i652.textureHeight = i653[22]
  i652.nativeSize = new pc.Vec2( i653[23], i653[24] )
  i652.pivot = new pc.Vec2( i653[25], i653[26] )
  i652.textureRectOffset = new pc.Vec2( i653[27], i653[28] )
  return i652
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i654 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i655 = data
  i654.name = i655[0]
  return i654
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i656 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i657 = data
  i656.name = i657[0]
  i656.ascent = i657[1]
  i656.originalLineHeight = i657[2]
  i656.fontSize = i657[3]
  var i659 = i657[4]
  var i658 = []
  for(var i = 0; i < i659.length; i += 1) {
    i658.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i659[i + 0]) );
  }
  i656.characterInfo = i658
  request.r(i657[5], i657[6], 0, i656, 'texture')
  i656.originalFontSize = i657[7]
  return i656
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i662 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i663 = data
  i662.index = i663[0]
  i662.advance = i663[1]
  i662.bearing = i663[2]
  i662.glyphWidth = i663[3]
  i662.glyphHeight = i663[4]
  i662.minX = i663[5]
  i662.maxX = i663[6]
  i662.minY = i663[7]
  i662.maxY = i663[8]
  i662.uvBottomLeftX = i663[9]
  i662.uvBottomLeftY = i663[10]
  i662.uvBottomRightX = i663[11]
  i662.uvBottomRightY = i663[12]
  i662.uvTopLeftX = i663[13]
  i662.uvTopLeftY = i663[14]
  i662.uvTopRightX = i663[15]
  i662.uvTopRightY = i663[16]
  return i662
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i664 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i665 = data
  i664.name = i665[0]
  i664.bytes64 = i665[1]
  i664.data = i665[2]
  return i664
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i666 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i667 = data
  var i669 = i667[0]
  var i668 = []
  for(var i = 0; i < i669.length; i += 2) {
  request.r(i669[i + 0], i669[i + 1], 2, i668, '')
  }
  i666.atlasAssets = i668
  i666.scale = i667[1]
  request.r(i667[2], i667[3], 0, i666, 'skeletonJSON')
  i666.isUpgradingBlendModeMaterials = !!i667[4]
  i666.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i667[5], i666.blendModeMaterials)
  var i671 = i667[6]
  var i670 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i671.length; i += 2) {
  request.r(i671[i + 0], i671[i + 1], 1, i670, '')
  }
  i666.skeletonDataModifiers = i670
  var i673 = i667[7]
  var i672 = []
  for(var i = 0; i < i673.length; i += 1) {
    i672.push( i673[i + 0] );
  }
  i666.fromAnimation = i672
  var i675 = i667[8]
  var i674 = []
  for(var i = 0; i < i675.length; i += 1) {
    i674.push( i675[i + 0] );
  }
  i666.toAnimation = i674
  i666.duration = i667[9]
  i666.defaultMix = i667[10]
  request.r(i667[11], i667[12], 0, i666, 'controller')
  return i666
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i678 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i679 = data
  i678.applyAdditiveMaterial = !!i679[0]
  var i681 = i679[1]
  var i680 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i681.length; i += 1) {
    i680.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i681[i + 0]));
  }
  i678.additiveMaterials = i680
  var i683 = i679[2]
  var i682 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i683.length; i += 1) {
    i682.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i683[i + 0]));
  }
  i678.multiplyMaterials = i682
  var i685 = i679[3]
  var i684 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i685.length; i += 1) {
    i684.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i685[i + 0]));
  }
  i678.screenMaterials = i684
  i678.requiresBlendModeMaterials = !!i679[4]
  return i678
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i688 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i689 = data
  i688.pageName = i689[0]
  request.r(i689[1], i689[2], 0, i688, 'material')
  return i688
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i692 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i693 = data
  request.r(i693[0], i693[1], 0, i692, 'atlasFile')
  var i695 = i693[2]
  var i694 = []
  for(var i = 0; i < i695.length; i += 2) {
  request.r(i695[i + 0], i695[i + 1], 2, i694, '')
  }
  i692.materials = i694
  i692.textureLoadingMode = i693[3]
  request.r(i693[4], i693[5], 0, i692, 'onDemandTextureLoader')
  return i692
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i698 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i699 = data
  i698.useSafeMode = !!i699[0]
  i698.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i699[1], i698.safeModeOptions)
  i698.timeScale = i699[2]
  i698.unscaledTimeScale = i699[3]
  i698.useSmoothDeltaTime = !!i699[4]
  i698.maxSmoothUnscaledTime = i699[5]
  i698.rewindCallbackMode = i699[6]
  i698.showUnityEditorReport = !!i699[7]
  i698.logBehaviour = i699[8]
  i698.drawGizmos = !!i699[9]
  i698.defaultRecyclable = !!i699[10]
  i698.defaultAutoPlay = i699[11]
  i698.defaultUpdateType = i699[12]
  i698.defaultTimeScaleIndependent = !!i699[13]
  i698.defaultEaseType = i699[14]
  i698.defaultEaseOvershootOrAmplitude = i699[15]
  i698.defaultEasePeriod = i699[16]
  i698.defaultAutoKill = !!i699[17]
  i698.defaultLoopType = i699[18]
  i698.debugMode = !!i699[19]
  i698.debugStoreTargetId = !!i699[20]
  i698.showPreviewPanel = !!i699[21]
  i698.storeSettingsLocation = i699[22]
  i698.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i699[23], i698.modules)
  i698.createASMDEF = !!i699[24]
  i698.showPlayingTweens = !!i699[25]
  i698.showPausedTweens = !!i699[26]
  return i698
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i700 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i701 = data
  i700.logBehaviour = i701[0]
  i700.nestedTweenFailureBehaviour = i701[1]
  return i700
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i702 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i703 = data
  i702.showPanel = !!i703[0]
  i702.audioEnabled = !!i703[1]
  i702.physicsEnabled = !!i703[2]
  i702.physics2DEnabled = !!i703[3]
  i702.spriteEnabled = !!i703[4]
  i702.uiEnabled = !!i703[5]
  i702.textMeshProEnabled = !!i703[6]
  i702.tk2DEnabled = !!i703[7]
  i702.deAudioEnabled = !!i703[8]
  i702.deUnityExtendedEnabled = !!i703[9]
  i702.epoOutlineEnabled = !!i703[10]
  return i702
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i704 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i705 = data
  var i707 = i705[0]
  var i706 = []
  for(var i = 0; i < i707.length; i += 1) {
    i706.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i707[i + 0]) );
  }
  i704.files = i706
  i704.componentToPrefabIds = i705[1]
  return i704
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i710 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i711 = data
  i710.path = i711[0]
  request.r(i711[1], i711[2], 0, i710, 'unityObject')
  return i710
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i712 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i713 = data
  var i715 = i713[0]
  var i714 = []
  for(var i = 0; i < i715.length; i += 1) {
    i714.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i715[i + 0]) );
  }
  i712.scriptsExecutionOrder = i714
  var i717 = i713[1]
  var i716 = []
  for(var i = 0; i < i717.length; i += 1) {
    i716.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i717[i + 0]) );
  }
  i712.sortingLayers = i716
  var i719 = i713[2]
  var i718 = []
  for(var i = 0; i < i719.length; i += 1) {
    i718.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i719[i + 0]) );
  }
  i712.cullingLayers = i718
  i712.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i713[3], i712.timeSettings)
  i712.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i713[4], i712.physicsSettings)
  i712.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i713[5], i712.physics2DSettings)
  i712.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i713[6], i712.qualitySettings)
  i712.enableRealtimeShadows = !!i713[7]
  i712.enableAutoInstancing = !!i713[8]
  i712.enableStaticBatching = !!i713[9]
  i712.enableDynamicBatching = !!i713[10]
  i712.usePreservativeDynamicBatching = !!i713[11]
  i712.lightmapEncodingQuality = i713[12]
  i712.desiredColorSpace = i713[13]
  var i721 = i713[14]
  var i720 = []
  for(var i = 0; i < i721.length; i += 1) {
    i720.push( i721[i + 0] );
  }
  i712.allTags = i720
  return i712
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i724 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i725 = data
  i724.name = i725[0]
  i724.value = i725[1]
  return i724
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i728 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i729 = data
  i728.id = i729[0]
  i728.name = i729[1]
  i728.value = i729[2]
  return i728
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i732 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i733 = data
  i732.id = i733[0]
  i732.name = i733[1]
  return i732
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i734 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i735 = data
  i734.fixedDeltaTime = i735[0]
  i734.maximumDeltaTime = i735[1]
  i734.timeScale = i735[2]
  i734.maximumParticleTimestep = i735[3]
  return i734
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i736 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i737 = data
  i736.gravity = new pc.Vec3( i737[0], i737[1], i737[2] )
  i736.defaultSolverIterations = i737[3]
  i736.bounceThreshold = i737[4]
  i736.autoSyncTransforms = !!i737[5]
  i736.autoSimulation = !!i737[6]
  var i739 = i737[7]
  var i738 = []
  for(var i = 0; i < i739.length; i += 1) {
    i738.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i739[i + 0]) );
  }
  i736.collisionMatrix = i738
  return i736
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i742 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i743 = data
  i742.enabled = !!i743[0]
  i742.layerId = i743[1]
  i742.otherLayerId = i743[2]
  return i742
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i744 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i745 = data
  request.r(i745[0], i745[1], 0, i744, 'material')
  i744.gravity = new pc.Vec2( i745[2], i745[3] )
  i744.positionIterations = i745[4]
  i744.velocityIterations = i745[5]
  i744.velocityThreshold = i745[6]
  i744.maxLinearCorrection = i745[7]
  i744.maxAngularCorrection = i745[8]
  i744.maxTranslationSpeed = i745[9]
  i744.maxRotationSpeed = i745[10]
  i744.baumgarteScale = i745[11]
  i744.baumgarteTOIScale = i745[12]
  i744.timeToSleep = i745[13]
  i744.linearSleepTolerance = i745[14]
  i744.angularSleepTolerance = i745[15]
  i744.defaultContactOffset = i745[16]
  i744.autoSimulation = !!i745[17]
  i744.queriesHitTriggers = !!i745[18]
  i744.queriesStartInColliders = !!i745[19]
  i744.callbacksOnDisable = !!i745[20]
  i744.reuseCollisionCallbacks = !!i745[21]
  i744.autoSyncTransforms = !!i745[22]
  var i747 = i745[23]
  var i746 = []
  for(var i = 0; i < i747.length; i += 1) {
    i746.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i747[i + 0]) );
  }
  i744.collisionMatrix = i746
  return i744
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i750 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i751 = data
  i750.enabled = !!i751[0]
  i750.layerId = i751[1]
  i750.otherLayerId = i751[2]
  return i750
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i752 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i753 = data
  var i755 = i753[0]
  var i754 = []
  for(var i = 0; i < i755.length; i += 1) {
    i754.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i755[i + 0]) );
  }
  i752.qualityLevels = i754
  var i757 = i753[1]
  var i756 = []
  for(var i = 0; i < i757.length; i += 1) {
    i756.push( i757[i + 0] );
  }
  i752.names = i756
  i752.shadows = i753[2]
  i752.anisotropicFiltering = i753[3]
  i752.antiAliasing = i753[4]
  i752.lodBias = i753[5]
  i752.shadowCascades = i753[6]
  i752.shadowDistance = i753[7]
  i752.shadowmaskMode = i753[8]
  i752.shadowProjection = i753[9]
  i752.shadowResolution = i753[10]
  i752.softParticles = !!i753[11]
  i752.softVegetation = !!i753[12]
  i752.activeColorSpace = i753[13]
  i752.desiredColorSpace = i753[14]
  i752.masterTextureLimit = i753[15]
  i752.maxQueuedFrames = i753[16]
  i752.particleRaycastBudget = i753[17]
  i752.pixelLightCount = i753[18]
  i752.realtimeReflectionProbes = !!i753[19]
  i752.shadowCascade2Split = i753[20]
  i752.shadowCascade4Split = new pc.Vec3( i753[21], i753[22], i753[23] )
  i752.streamingMipmapsActive = !!i753[24]
  i752.vSyncCount = i753[25]
  i752.asyncUploadBufferSize = i753[26]
  i752.asyncUploadTimeSlice = i753[27]
  i752.billboardsFaceCameraPosition = !!i753[28]
  i752.shadowNearPlaneOffset = i753[29]
  i752.streamingMipmapsMemoryBudget = i753[30]
  i752.maximumLODLevel = i753[31]
  i752.streamingMipmapsAddAllCameras = !!i753[32]
  i752.streamingMipmapsMaxLevelReduction = i753[33]
  i752.streamingMipmapsRenderersPerFrame = i753[34]
  i752.resolutionScalingFixedDPIFactor = i753[35]
  i752.streamingMipmapsMaxFileIORequests = i753[36]
  i752.currentQualityLevel = i753[37]
  return i752
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"36":[37],"38":[37],"39":[37],"40":[37],"41":[37],"42":[37],"43":[44],"45":[2],"46":[47],"48":[47],"49":[47],"50":[47],"51":[47],"52":[47],"53":[54],"55":[54],"56":[54],"57":[54],"58":[54],"59":[54],"60":[54],"61":[54],"62":[54],"63":[54],"64":[54],"65":[54],"66":[54],"67":[2],"68":[69],"70":[71],"72":[71],"8":[7],"73":[21],"74":[75],"76":[7],"77":[11,7],"78":[69],"21":[11,7],"79":[80,69],"81":[69],"82":[69,83],"84":[47],"85":[54],"86":[75],"87":[88],"89":[90],"91":[2],"92":[93],"94":[7],"95":[69,7],"96":[7,11],"97":[7],"98":[11,7],"99":[69],"100":[11,7],"101":[7],"102":[103],"104":[103],"105":[103],"106":[7],"107":[7],"10":[8],"12":[11,7],"108":[7],"9":[8],"109":[7],"110":[7],"111":[7],"112":[7],"113":[7],"114":[7],"115":[7],"17":[7],"116":[7],"117":[11,7],"24":[7],"118":[7],"119":[7],"16":[7],"13":[11,7],"120":[7],"121":[5],"122":[5],"6":[5],"123":[5],"124":[2],"125":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","UnityEngine.MonoBehaviour","DriveGameController","UnityEngine.GameObject","Spine.Unity.SkeletonGraphic","UnityEngine.AudioClip","UnityEngine.UI.Button","UnityEngine.UI.RectMask2D","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","DG.Tweening.DOTweenAnimation","UnityEngine.AudioSource","LayoutController","AudioController","UnityEngine.Transform","LunaController","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonSubmeshGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonRenderer","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "08/04/2026 10:21:04";

Deserializers.lunaDaysRunning = "146.0";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_HuyNQ_TPBT_V03_NgocNDL";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1932";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4856";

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

Deserializers.buildID = "dd93aaa9-bba4-4002-8623-02dec7780261";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

