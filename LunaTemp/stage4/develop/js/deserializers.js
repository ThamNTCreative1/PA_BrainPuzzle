var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i610 = root || request.c( 'UnityEngine.JointSpring' )
  var i611 = data
  i610.spring = i611[0]
  i610.damper = i611[1]
  i610.targetPosition = i611[2]
  return i610
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i612 = root || request.c( 'UnityEngine.JointMotor' )
  var i613 = data
  i612.m_TargetVelocity = i613[0]
  i612.m_Force = i613[1]
  i612.m_FreeSpin = i613[2]
  return i612
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i614 = root || request.c( 'UnityEngine.JointLimits' )
  var i615 = data
  i614.m_Min = i615[0]
  i614.m_Max = i615[1]
  i614.m_Bounciness = i615[2]
  i614.m_BounceMinVelocity = i615[3]
  i614.m_ContactDistance = i615[4]
  i614.minBounce = i615[5]
  i614.maxBounce = i615[6]
  return i614
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i616 = root || request.c( 'UnityEngine.JointDrive' )
  var i617 = data
  i616.m_PositionSpring = i617[0]
  i616.m_PositionDamper = i617[1]
  i616.m_MaximumForce = i617[2]
  i616.m_UseAcceleration = i617[3]
  return i616
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i618 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i619 = data
  i618.m_Spring = i619[0]
  i618.m_Damper = i619[1]
  return i618
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i620 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i621 = data
  i620.m_Limit = i621[0]
  i620.m_Bounciness = i621[1]
  i620.m_ContactDistance = i621[2]
  return i620
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i622 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i623 = data
  i622.m_ExtremumSlip = i623[0]
  i622.m_ExtremumValue = i623[1]
  i622.m_AsymptoteSlip = i623[2]
  i622.m_AsymptoteValue = i623[3]
  i622.m_Stiffness = i623[4]
  return i622
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i624 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i625 = data
  i624.m_LowerAngle = i625[0]
  i624.m_UpperAngle = i625[1]
  return i624
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i626 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i627 = data
  i626.m_MotorSpeed = i627[0]
  i626.m_MaximumMotorTorque = i627[1]
  return i626
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i628 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i629 = data
  i628.m_DampingRatio = i629[0]
  i628.m_Frequency = i629[1]
  i628.m_Angle = i629[2]
  return i628
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i630 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i631 = data
  i630.m_LowerTranslation = i631[0]
  i630.m_UpperTranslation = i631[1]
  return i630
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i632 = root || new pc.UnityMaterial()
  var i633 = data
  i632.name = i633[0]
  request.r(i633[1], i633[2], 0, i632, 'shader')
  i632.renderQueue = i633[3]
  i632.enableInstancing = !!i633[4]
  var i635 = i633[5]
  var i634 = []
  for(var i = 0; i < i635.length; i += 1) {
    i634.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i635[i + 0]) );
  }
  i632.floatParameters = i634
  var i637 = i633[6]
  var i636 = []
  for(var i = 0; i < i637.length; i += 1) {
    i636.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i637[i + 0]) );
  }
  i632.colorParameters = i636
  var i639 = i633[7]
  var i638 = []
  for(var i = 0; i < i639.length; i += 1) {
    i638.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i639[i + 0]) );
  }
  i632.vectorParameters = i638
  var i641 = i633[8]
  var i640 = []
  for(var i = 0; i < i641.length; i += 1) {
    i640.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i641[i + 0]) );
  }
  i632.textureParameters = i640
  var i643 = i633[9]
  var i642 = []
  for(var i = 0; i < i643.length; i += 1) {
    i642.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i643[i + 0]) );
  }
  i632.materialFlags = i642
  return i632
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i646 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i647 = data
  i646.name = i647[0]
  i646.value = i647[1]
  return i646
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i650 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i651 = data
  i650.name = i651[0]
  i650.value = new pc.Color(i651[1], i651[2], i651[3], i651[4])
  return i650
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i654 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i655 = data
  i654.name = i655[0]
  i654.value = new pc.Vec4( i655[1], i655[2], i655[3], i655[4] )
  return i654
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i658 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i659 = data
  i658.name = i659[0]
  request.r(i659[1], i659[2], 0, i658, 'value')
  return i658
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i662 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i663 = data
  i662.name = i663[0]
  i662.enabled = !!i663[1]
  return i662
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i664 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i665 = data
  i664.name = i665[0]
  i664.width = i665[1]
  i664.height = i665[2]
  i664.mipmapCount = i665[3]
  i664.anisoLevel = i665[4]
  i664.filterMode = i665[5]
  i664.hdr = !!i665[6]
  i664.format = i665[7]
  i664.wrapMode = i665[8]
  i664.alphaIsTransparency = !!i665[9]
  i664.alphaSource = i665[10]
  i664.graphicsFormat = i665[11]
  i664.sRGBTexture = !!i665[12]
  i664.desiredColorSpace = i665[13]
  i664.wrapU = i665[14]
  i664.wrapV = i665[15]
  return i664
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i666 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i667 = data
  i666.name = i667[0]
  i666.halfPrecision = !!i667[1]
  i666.useSimplification = !!i667[2]
  i666.useUInt32IndexFormat = !!i667[3]
  i666.vertexCount = i667[4]
  i666.aabb = i667[5]
  var i669 = i667[6]
  var i668 = []
  for(var i = 0; i < i669.length; i += 1) {
    i668.push( !!i669[i + 0] );
  }
  i666.streams = i668
  i666.vertices = i667[7]
  var i671 = i667[8]
  var i670 = []
  for(var i = 0; i < i671.length; i += 1) {
    i670.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i671[i + 0]) );
  }
  i666.subMeshes = i670
  var i673 = i667[9]
  var i672 = []
  for(var i = 0; i < i673.length; i += 16) {
    i672.push( new pc.Mat4().setData(i673[i + 0], i673[i + 1], i673[i + 2], i673[i + 3],  i673[i + 4], i673[i + 5], i673[i + 6], i673[i + 7],  i673[i + 8], i673[i + 9], i673[i + 10], i673[i + 11],  i673[i + 12], i673[i + 13], i673[i + 14], i673[i + 15]) );
  }
  i666.bindposes = i672
  var i675 = i667[10]
  var i674 = []
  for(var i = 0; i < i675.length; i += 1) {
    i674.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i675[i + 0]) );
  }
  i666.blendShapes = i674
  return i666
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i680 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i681 = data
  i680.triangles = i681[0]
  return i680
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i686 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i687 = data
  i686.name = i687[0]
  var i689 = i687[1]
  var i688 = []
  for(var i = 0; i < i689.length; i += 1) {
    i688.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i689[i + 0]) );
  }
  i686.frames = i688
  return i686
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i690 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i691 = data
  i690.name = i691[0]
  i690.index = i691[1]
  i690.startup = !!i691[2]
  return i690
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i692 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i693 = data
  i692.aspect = i693[0]
  i692.orthographic = !!i693[1]
  i692.orthographicSize = i693[2]
  i692.backgroundColor = new pc.Color(i693[3], i693[4], i693[5], i693[6])
  i692.nearClipPlane = i693[7]
  i692.farClipPlane = i693[8]
  i692.fieldOfView = i693[9]
  i692.depth = i693[10]
  i692.clearFlags = i693[11]
  i692.cullingMask = i693[12]
  i692.rect = i693[13]
  request.r(i693[14], i693[15], 0, i692, 'targetTexture')
  i692.usePhysicalProperties = !!i693[16]
  i692.focalLength = i693[17]
  i692.sensorSize = new pc.Vec2( i693[18], i693[19] )
  i692.lensShift = new pc.Vec2( i693[20], i693[21] )
  i692.gateFit = i693[22]
  i692.commandBufferCount = i693[23]
  i692.cameraType = i693[24]
  i692.enabled = !!i693[25]
  return i692
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i694 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i695 = data
  i694.name = i695[0]
  i694.tagId = i695[1]
  i694.enabled = !!i695[2]
  i694.isStatic = !!i695[3]
  i694.layer = i695[4]
  return i694
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i696 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i697 = data
  i696.pivot = new pc.Vec2( i697[0], i697[1] )
  i696.anchorMin = new pc.Vec2( i697[2], i697[3] )
  i696.anchorMax = new pc.Vec2( i697[4], i697[5] )
  i696.sizeDelta = new pc.Vec2( i697[6], i697[7] )
  i696.anchoredPosition3D = new pc.Vec3( i697[8], i697[9], i697[10] )
  i696.rotation = new pc.Quat(i697[11], i697[12], i697[13], i697[14])
  i696.scale = new pc.Vec3( i697[15], i697[16], i697[17] )
  return i696
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i698 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i699 = data
  i698.planeDistance = i699[0]
  i698.referencePixelsPerUnit = i699[1]
  i698.isFallbackOverlay = !!i699[2]
  i698.renderMode = i699[3]
  i698.renderOrder = i699[4]
  i698.sortingLayerName = i699[5]
  i698.sortingOrder = i699[6]
  i698.scaleFactor = i699[7]
  request.r(i699[8], i699[9], 0, i698, 'worldCamera')
  i698.overrideSorting = !!i699[10]
  i698.pixelPerfect = !!i699[11]
  i698.targetDisplay = i699[12]
  i698.overridePixelPerfect = !!i699[13]
  i698.enabled = !!i699[14]
  return i698
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i700 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i701 = data
  i700.m_UiScaleMode = i701[0]
  i700.m_ReferencePixelsPerUnit = i701[1]
  i700.m_ScaleFactor = i701[2]
  i700.m_ReferenceResolution = new pc.Vec2( i701[3], i701[4] )
  i700.m_ScreenMatchMode = i701[5]
  i700.m_MatchWidthOrHeight = i701[6]
  i700.m_PhysicalUnit = i701[7]
  i700.m_FallbackScreenDPI = i701[8]
  i700.m_DefaultSpriteDPI = i701[9]
  i700.m_DynamicPixelsPerUnit = i701[10]
  i700.m_PresetInfoIsWorld = !!i701[11]
  return i700
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i702 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i703 = data
  i702.m_IgnoreReversedGraphics = !!i703[0]
  i702.m_BlockingObjects = i703[1]
  i702.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i703[2] )
  return i702
}

Deserializers["Playable.GameManager"] = function (request, data, root) {
  var i704 = root || request.c( 'Playable.GameManager' )
  var i705 = data
  i704.EventCountdownEndGame = request.d('System.Action', i705[0], i704.EventCountdownEndGame)
  i704._totalEvent = i705[1]
  i704._maxEvent = i705[2]
  i704._endTime = i705[3]
  request.r(i705[4], i705[5], 0, i704, '_backgroundMusic')
  request.r(i705[6], i705[7], 0, i704, '_backgroundTexture')
  i704._backgroundColor = new pc.Color(i705[8], i705[9], i705[10], i705[11])
  i704._levelColor = new pc.Color(i705[12], i705[13], i705[14], i705[15])
  i704._titleColor = new pc.Color(i705[16], i705[17], i705[18], i705[19])
  request.r(i705[20], i705[21], 0, i704, '_btnBlock')
  request.r(i705[22], i705[23], 0, i704, '_background')
  request.r(i705[24], i705[25], 0, i704, '_losePanel')
  request.r(i705[26], i705[27], 0, i704, '_winPanel')
  var i707 = i705[28]
  var i706 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.ParticleSystem')))
  for(var i = 0; i < i707.length; i += 2) {
  request.r(i707[i + 0], i707[i + 1], 1, i706, '')
  }
  i704._vfxWin = i706
  request.r(i705[29], i705[30], 0, i704, '_progressFillImage')
  request.r(i705[31], i705[32], 0, i704, '_progressText')
  i704._progressTweenDuration = i705[33]
  request.r(i705[34], i705[35], 0, i704, '_timerFillImage')
  request.r(i705[36], i705[37], 0, i704, '_timerText')
  request.r(i705[38], i705[39], 0, i704, '_levelText')
  request.r(i705[40], i705[41], 0, i704, '_titleText')
  i704._timerPunchScale = i705[42]
  request.r(i705[43], i705[44], 0, i704, '_logo')
  request.r(i705[45], i705[46], 0, i704, '_logo1')
  request.r(i705[47], i705[48], 0, i704, '_logo2')
  return i704
}

Deserializers["System.Action"] = function (request, data, root) {
  var i708 = root || request.c( 'System.Action' )
  var i709 = data
  return i708
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i712 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i713 = data
  i712.cullTransparentMesh = !!i713[0]
  return i712
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i714 = root || request.c( 'UnityEngine.UI.Image' )
  var i715 = data
  request.r(i715[0], i715[1], 0, i714, 'm_Sprite')
  i714.m_Type = i715[2]
  i714.m_PreserveAspect = !!i715[3]
  i714.m_FillCenter = !!i715[4]
  i714.m_FillMethod = i715[5]
  i714.m_FillAmount = i715[6]
  i714.m_FillClockwise = !!i715[7]
  i714.m_FillOrigin = i715[8]
  i714.m_UseSpriteMesh = !!i715[9]
  i714.m_PixelsPerUnitMultiplier = i715[10]
  request.r(i715[11], i715[12], 0, i714, 'm_Material')
  i714.m_Maskable = !!i715[13]
  i714.m_Color = new pc.Color(i715[14], i715[15], i715[16], i715[17])
  i714.m_RaycastTarget = !!i715[18]
  i714.m_RaycastPadding = new pc.Vec4( i715[19], i715[20], i715[21], i715[22] )
  return i714
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i716 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i717 = data
  i716.m_hasFontAssetChanged = !!i717[0]
  request.r(i717[1], i717[2], 0, i716, 'm_baseMaterial')
  i716.m_maskOffset = new pc.Vec4( i717[3], i717[4], i717[5], i717[6] )
  i716.m_text = i717[7]
  i716.m_isRightToLeft = !!i717[8]
  request.r(i717[9], i717[10], 0, i716, 'm_fontAsset')
  request.r(i717[11], i717[12], 0, i716, 'm_sharedMaterial')
  var i719 = i717[13]
  var i718 = []
  for(var i = 0; i < i719.length; i += 2) {
  request.r(i719[i + 0], i719[i + 1], 2, i718, '')
  }
  i716.m_fontSharedMaterials = i718
  request.r(i717[14], i717[15], 0, i716, 'm_fontMaterial')
  var i721 = i717[16]
  var i720 = []
  for(var i = 0; i < i721.length; i += 2) {
  request.r(i721[i + 0], i721[i + 1], 2, i720, '')
  }
  i716.m_fontMaterials = i720
  i716.m_fontColor32 = UnityEngine.Color32.ConstructColor(i717[17], i717[18], i717[19], i717[20])
  i716.m_fontColor = new pc.Color(i717[21], i717[22], i717[23], i717[24])
  i716.m_enableVertexGradient = !!i717[25]
  i716.m_colorMode = i717[26]
  i716.m_fontColorGradient = request.d('TMPro.VertexGradient', i717[27], i716.m_fontColorGradient)
  request.r(i717[28], i717[29], 0, i716, 'm_fontColorGradientPreset')
  request.r(i717[30], i717[31], 0, i716, 'm_spriteAsset')
  i716.m_tintAllSprites = !!i717[32]
  request.r(i717[33], i717[34], 0, i716, 'm_StyleSheet')
  i716.m_TextStyleHashCode = i717[35]
  i716.m_overrideHtmlColors = !!i717[36]
  i716.m_faceColor = UnityEngine.Color32.ConstructColor(i717[37], i717[38], i717[39], i717[40])
  i716.m_fontSize = i717[41]
  i716.m_fontSizeBase = i717[42]
  i716.m_fontWeight = i717[43]
  i716.m_enableAutoSizing = !!i717[44]
  i716.m_fontSizeMin = i717[45]
  i716.m_fontSizeMax = i717[46]
  i716.m_fontStyle = i717[47]
  i716.m_HorizontalAlignment = i717[48]
  i716.m_VerticalAlignment = i717[49]
  i716.m_textAlignment = i717[50]
  i716.m_characterSpacing = i717[51]
  i716.m_wordSpacing = i717[52]
  i716.m_lineSpacing = i717[53]
  i716.m_lineSpacingMax = i717[54]
  i716.m_paragraphSpacing = i717[55]
  i716.m_charWidthMaxAdj = i717[56]
  i716.m_TextWrappingMode = i717[57]
  i716.m_wordWrappingRatios = i717[58]
  i716.m_overflowMode = i717[59]
  request.r(i717[60], i717[61], 0, i716, 'm_linkedTextComponent')
  request.r(i717[62], i717[63], 0, i716, 'parentLinkedComponent')
  i716.m_enableKerning = !!i717[64]
  var i723 = i717[65]
  var i722 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i723.length; i += 1) {
    i722.add(i723[i + 0]);
  }
  i716.m_ActiveFontFeatures = i722
  i716.m_enableExtraPadding = !!i717[66]
  i716.checkPaddingRequired = !!i717[67]
  i716.m_isRichText = !!i717[68]
  i716.m_parseCtrlCharacters = !!i717[69]
  i716.m_isOrthographic = !!i717[70]
  i716.m_isCullingEnabled = !!i717[71]
  i716.m_horizontalMapping = i717[72]
  i716.m_verticalMapping = i717[73]
  i716.m_uvLineOffset = i717[74]
  i716.m_geometrySortingOrder = i717[75]
  i716.m_IsTextObjectScaleStatic = !!i717[76]
  i716.m_VertexBufferAutoSizeReduction = !!i717[77]
  i716.m_useMaxVisibleDescender = !!i717[78]
  i716.m_pageToDisplay = i717[79]
  i716.m_margin = new pc.Vec4( i717[80], i717[81], i717[82], i717[83] )
  i716.m_isUsingLegacyAnimationComponent = !!i717[84]
  i716.m_isVolumetricText = !!i717[85]
  request.r(i717[86], i717[87], 0, i716, 'm_Material')
  i716.m_EmojiFallbackSupport = !!i717[88]
  i716.m_Maskable = !!i717[89]
  i716.m_Color = new pc.Color(i717[90], i717[91], i717[92], i717[93])
  i716.m_RaycastTarget = !!i717[94]
  i716.m_RaycastPadding = new pc.Vec4( i717[95], i717[96], i717[97], i717[98] )
  return i716
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i726 = root || request.c( 'TMPro.VertexGradient' )
  var i727 = data
  i726.topLeft = new pc.Color(i727[0], i727[1], i727[2], i727[3])
  i726.topRight = new pc.Color(i727[4], i727[5], i727[6], i727[7])
  i726.bottomLeft = new pc.Color(i727[8], i727[9], i727[10], i727[11])
  i726.bottomRight = new pc.Color(i727[12], i727[13], i727[14], i727[15])
  return i726
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i730 = root || request.c( 'UnityEngine.UI.Button' )
  var i731 = data
  i730.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i731[0], i730.m_OnClick)
  i730.m_Navigation = request.d('UnityEngine.UI.Navigation', i731[1], i730.m_Navigation)
  i730.m_Transition = i731[2]
  i730.m_Colors = request.d('UnityEngine.UI.ColorBlock', i731[3], i730.m_Colors)
  i730.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i731[4], i730.m_SpriteState)
  i730.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i731[5], i730.m_AnimationTriggers)
  i730.m_Interactable = !!i731[6]
  request.r(i731[7], i731[8], 0, i730, 'm_TargetGraphic')
  return i730
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i732 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i733 = data
  i732.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i733[0], i732.m_PersistentCalls)
  return i732
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i734 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i735 = data
  var i737 = i735[0]
  var i736 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i737.length; i += 1) {
    i736.add(request.d('UnityEngine.Events.PersistentCall', i737[i + 0]));
  }
  i734.m_Calls = i736
  return i734
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i740 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i741 = data
  request.r(i741[0], i741[1], 0, i740, 'm_Target')
  i740.m_TargetAssemblyTypeName = i741[2]
  i740.m_MethodName = i741[3]
  i740.m_Mode = i741[4]
  i740.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i741[5], i740.m_Arguments)
  i740.m_CallState = i741[6]
  return i740
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i742 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i743 = data
  request.r(i743[0], i743[1], 0, i742, 'm_ObjectArgument')
  i742.m_ObjectArgumentAssemblyTypeName = i743[2]
  i742.m_IntArgument = i743[3]
  i742.m_FloatArgument = i743[4]
  i742.m_StringArgument = i743[5]
  i742.m_BoolArgument = !!i743[6]
  return i742
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i744 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i745 = data
  i744.m_Mode = i745[0]
  i744.m_WrapAround = !!i745[1]
  request.r(i745[2], i745[3], 0, i744, 'm_SelectOnUp')
  request.r(i745[4], i745[5], 0, i744, 'm_SelectOnDown')
  request.r(i745[6], i745[7], 0, i744, 'm_SelectOnLeft')
  request.r(i745[8], i745[9], 0, i744, 'm_SelectOnRight')
  return i744
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i746 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i747 = data
  i746.m_NormalColor = new pc.Color(i747[0], i747[1], i747[2], i747[3])
  i746.m_HighlightedColor = new pc.Color(i747[4], i747[5], i747[6], i747[7])
  i746.m_PressedColor = new pc.Color(i747[8], i747[9], i747[10], i747[11])
  i746.m_SelectedColor = new pc.Color(i747[12], i747[13], i747[14], i747[15])
  i746.m_DisabledColor = new pc.Color(i747[16], i747[17], i747[18], i747[19])
  i746.m_ColorMultiplier = i747[20]
  i746.m_FadeDuration = i747[21]
  return i746
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i748 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i749 = data
  request.r(i749[0], i749[1], 0, i748, 'm_HighlightedSprite')
  request.r(i749[2], i749[3], 0, i748, 'm_PressedSprite')
  request.r(i749[4], i749[5], 0, i748, 'm_SelectedSprite')
  request.r(i749[6], i749[7], 0, i748, 'm_DisabledSprite')
  return i748
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i750 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i751 = data
  i750.m_NormalTrigger = i751[0]
  i750.m_HighlightedTrigger = i751[1]
  i750.m_PressedTrigger = i751[2]
  i750.m_SelectedTrigger = i751[3]
  i750.m_DisabledTrigger = i751[4]
  return i750
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i752 = root || request.c( 'UnityEngine.UI.Mask' )
  var i753 = data
  i752.m_ShowMaskGraphic = !!i753[0]
  return i752
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i754 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i755 = data
  request.r(i755[0], i755[1], 0, i754, 'clip')
  request.r(i755[2], i755[3], 0, i754, 'outputAudioMixerGroup')
  i754.playOnAwake = !!i755[4]
  i754.loop = !!i755[5]
  i754.time = i755[6]
  i754.volume = i755[7]
  i754.pitch = i755[8]
  i754.enabled = !!i755[9]
  return i754
}

Deserializers["GameController"] = function (request, data, root) {
  var i756 = root || request.c( 'GameController' )
  var i757 = data
  request.r(i757[0], i757[1], 0, i756, '_tutorialHand')
  request.r(i757[2], i757[3], 0, i756, '_tutorialFrom')
  request.r(i757[4], i757[5], 0, i756, '_tutorialTo')
  i756._tutorialScaleDuration = i757[6]
  i756._tutorialMoveDuration = i757[7]
  i756._tutorialStartDelay = i757[8]
  var i759 = i757[9]
  var i758 = new (System.Collections.Generic.List$1(Bridge.ns('Target')))
  for(var i = 0; i < i759.length; i += 2) {
  request.r(i759[i + 0], i759[i + 1], 1, i758, '')
  }
  i756._targets = i758
  return i756
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i762 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i763 = data
  request.r(i763[0], i763[1], 0, i762, 'skeletonDataAsset')
  request.r(i763[2], i763[3], 0, i762, 'additiveMaterial')
  request.r(i763[4], i763[5], 0, i762, 'multiplyMaterial')
  request.r(i763[6], i763[7], 0, i762, 'screenMaterial')
  i762.forceAdditiveMaterial = !!i763[8]
  i762.initialSkinName = i763[9]
  i762.initialFlipX = !!i763[10]
  i762.initialFlipY = !!i763[11]
  i762.startingAnimation = i763[12]
  i762.startingLoop = !!i763[13]
  i762.timeScale = i763[14]
  i762.freeze = !!i763[15]
  i762.layoutScaleMode = i763[16]
  i762.updateWhenInvisible = i763[17]
  i762.allowMultipleCanvasRenderers = !!i763[18]
  var i765 = i763[19]
  var i764 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i765.length; i += 2) {
  request.r(i765[i + 0], i765[i + 1], 1, i764, '')
  }
  i762.canvasRenderers = i764
  i762.enableSeparatorSlots = !!i763[20]
  i762.updateSeparatorPartLocation = !!i763[21]
  i762.updateSeparatorPartScale = !!i763[22]
  i762.disableMeshAssignmentOnOverride = !!i763[23]
  i762.m_SkeletonColor = new pc.Color(i763[24], i763[25], i763[26], i763[27])
  i762.referenceSize = new pc.Vec2( i763[28], i763[29] )
  i762.pivotOffset = new pc.Vec2( i763[30], i763[31] )
  i762.referenceScale = i763[32]
  i762.layoutScale = i763[33]
  i762.rectTransformSize = new pc.Vec2( i763[34], i763[35] )
  i762.editReferenceRect = !!i763[36]
  var i767 = i763[37]
  var i766 = []
  for(var i = 0; i < i767.length; i += 1) {
    i766.push( i767[i + 0] );
  }
  i762.separatorSlotNames = i766
  var i769 = i763[38]
  var i768 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i769.length; i += 2) {
  request.r(i769[i + 0], i769[i + 1], 1, i768, '')
  }
  i762.separatorParts = i768
  i762.physicsPositionInheritanceFactor = new pc.Vec2( i763[39], i763[40] )
  i762.physicsRotationInheritanceFactor = i763[41]
  request.r(i763[42], i763[43], 0, i762, 'physicsMovementRelativeTo')
  i762.meshGenerator = request.d('Spine.Unity.MeshGenerator', i763[44], i762.meshGenerator)
  i762.updateTiming = i763[45]
  i762.unscaledTime = !!i763[46]
  request.r(i763[47], i763[48], 0, i762, 'm_Material')
  i762.m_Maskable = !!i763[49]
  i762.m_Color = new pc.Color(i763[50], i763[51], i763[52], i763[53])
  i762.m_RaycastTarget = !!i763[54]
  i762.m_RaycastPadding = new pc.Vec4( i763[55], i763[56], i763[57], i763[58] )
  return i762
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i776 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i777 = data
  i776.settings = request.d('Spine.Unity.MeshGenerator+Settings', i777[0], i776.settings)
  return i776
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i778 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i779 = data
  i778.useClipping = !!i779[0]
  i778.zSpacing = i779[1]
  i778.tintBlack = !!i779[2]
  i778.canvasGroupCompatible = !!i779[3]
  i778.pmaVertexColors = !!i779[4]
  i778.addNormals = !!i779[5]
  i778.calculateTangents = !!i779[6]
  i778.immutableTriangles = !!i779[7]
  return i778
}

Deserializers["Playable.Window"] = function (request, data, root) {
  var i780 = root || request.c( 'Playable.Window' )
  var i781 = data
  i780._animWindow = i781[0]
  i780._animGhost = i781[1]
  request.r(i781[2], i781[3], 0, i780, '_skeletonWindow')
  request.r(i781[4], i781[5], 0, i780, '_skeletonGhost')
  return i780
}

Deserializers["SpineEventSoundPlayer"] = function (request, data, root) {
  var i782 = root || request.c( 'SpineEventSoundPlayer' )
  var i783 = data
  request.r(i783[0], i783[1], 0, i782, 'skeletonAnimation')
  request.r(i783[2], i783[3], 0, i782, 'skeletonGraphic')
  request.r(i783[4], i783[5], 0, i782, 'audioSource')
  var i785 = i783[6]
  var i784 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioClip')))
  for(var i = 0; i < i785.length; i += 2) {
  request.r(i785[i + 0], i785[i + 1], 1, i784, '')
  }
  i782.audioClips = i784
  return i782
}

Deserializers["Girl"] = function (request, data, root) {
  var i788 = root || request.c( 'Girl' )
  var i789 = data
  request.r(i789[0], i789[1], 0, i788, '_skeletonGraphic')
  i788._defaultAnimation = request.d('SpineAnimationData', i789[2], i788._defaultAnimation)
  return i788
}

Deserializers["SpineAnimationData"] = function (request, data, root) {
  var i790 = root || request.c( 'SpineAnimationData' )
  var i791 = data
  i790.animationName = i791[0]
  i790.loop = !!i791[1]
  return i790
}

Deserializers["Target"] = function (request, data, root) {
  var i792 = root || request.c( 'Target' )
  var i793 = data
  request.r(i793[0], i793[1], 0, i792, '_skeletonGraphic')
  request.r(i793[2], i793[3], 0, i792, '_dropArea')
  var i795 = i793[4]
  var i794 = new (System.Collections.Generic.List$1(Bridge.ns('Target+TargetReaction')))
  for(var i = 0; i < i795.length; i += 1) {
    i794.add(request.d('Target+TargetReaction', i795[i + 0]));
  }
  i792._reactions = i794
  return i792
}

Deserializers["Target+TargetReaction"] = function (request, data, root) {
  var i798 = root || request.c( 'Target+TargetReaction' )
  var i799 = data
  i798.itemType = i799[0]
  var i801 = i799[1]
  var i800 = new (System.Collections.Generic.List$1(Bridge.ns('SpineAnimationData')))
  for(var i = 0; i < i801.length; i += 1) {
    i800.add(request.d('SpineAnimationData', i801[i + 0]));
  }
  i798.animations = i800
  return i798
}

Deserializers["Item"] = function (request, data, root) {
  var i804 = root || request.c( 'Item' )
  var i805 = data
  i804._itemType = i805[0]
  request.r(i805[1], i805[2], 0, i804, '_normalVisual')
  request.r(i805[3], i805[4], 0, i804, '_activeVisual')
  request.r(i805[5], i805[6], 0, i804, '_girl')
  request.r(i805[7], i805[8], 0, i804, '_skeletonGraphic')
  var i807 = i805[9]
  var i806 = new (System.Collections.Generic.List$1(Bridge.ns('SpineAnimationData')))
  for(var i = 0; i < i807.length; i += 1) {
    i806.add(request.d('SpineAnimationData', i807[i + 0]));
  }
  i804._girlAnimations = i806
  i804._girlSkinName = i805[10]
  i804._dropDetectionPadding = i805[11]
  request.r(i805[12], i805[13], 0, i804, '_dropSound')
  return i804
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i808 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i809 = data
  i808.m_Alpha = i809[0]
  i808.m_Interactable = !!i809[1]
  i808.m_BlocksRaycasts = !!i809[2]
  i808.m_IgnoreParentGroups = !!i809[3]
  i808.enabled = !!i809[4]
  return i808
}

Deserializers["UnityEngine.UI.HorizontalLayoutGroup"] = function (request, data, root) {
  var i810 = root || request.c( 'UnityEngine.UI.HorizontalLayoutGroup' )
  var i811 = data
  i810.m_Spacing = i811[0]
  i810.m_ChildForceExpandWidth = !!i811[1]
  i810.m_ChildForceExpandHeight = !!i811[2]
  i810.m_ChildControlWidth = !!i811[3]
  i810.m_ChildControlHeight = !!i811[4]
  i810.m_ChildScaleWidth = !!i811[5]
  i810.m_ChildScaleHeight = !!i811[6]
  i810.m_ReverseArrangement = !!i811[7]
  i810.m_Padding = UnityEngine.RectOffset.FromPaddings(i811[8], i811[9], i811[10], i811[11])
  i810.m_ChildAlignment = i811[12]
  return i810
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i812 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i813 = data
  i812.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i813[0], i812.main)
  i812.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i813[1], i812.colorBySpeed)
  i812.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i813[2], i812.colorOverLifetime)
  i812.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i813[3], i812.emission)
  i812.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i813[4], i812.rotationBySpeed)
  i812.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i813[5], i812.rotationOverLifetime)
  i812.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i813[6], i812.shape)
  i812.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i813[7], i812.sizeBySpeed)
  i812.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i813[8], i812.sizeOverLifetime)
  i812.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i813[9], i812.textureSheetAnimation)
  i812.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i813[10], i812.velocityOverLifetime)
  i812.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i813[11], i812.noise)
  i812.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i813[12], i812.inheritVelocity)
  i812.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i813[13], i812.forceOverLifetime)
  i812.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i813[14], i812.limitVelocityOverLifetime)
  i812.useAutoRandomSeed = !!i813[15]
  i812.randomSeed = i813[16]
  return i812
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i814 = root || new pc.ParticleSystemMain()
  var i815 = data
  i814.duration = i815[0]
  i814.loop = !!i815[1]
  i814.prewarm = !!i815[2]
  i814.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i815[3], i814.startDelay)
  i814.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i815[4], i814.startLifetime)
  i814.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i815[5], i814.startSpeed)
  i814.startSize3D = !!i815[6]
  i814.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i815[7], i814.startSizeX)
  i814.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i815[8], i814.startSizeY)
  i814.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i815[9], i814.startSizeZ)
  i814.startRotation3D = !!i815[10]
  i814.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i815[11], i814.startRotationX)
  i814.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i815[12], i814.startRotationY)
  i814.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i815[13], i814.startRotationZ)
  i814.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i815[14], i814.startColor)
  i814.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i815[15], i814.gravityModifier)
  i814.simulationSpace = i815[16]
  request.r(i815[17], i815[18], 0, i814, 'customSimulationSpace')
  i814.simulationSpeed = i815[19]
  i814.useUnscaledTime = !!i815[20]
  i814.scalingMode = i815[21]
  i814.playOnAwake = !!i815[22]
  i814.maxParticles = i815[23]
  i814.emitterVelocityMode = i815[24]
  i814.stopAction = i815[25]
  return i814
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i816 = root || new pc.MinMaxCurve()
  var i817 = data
  i816.mode = i817[0]
  i816.curveMin = new pc.AnimationCurve( { keys_flow: i817[1] } )
  i816.curveMax = new pc.AnimationCurve( { keys_flow: i817[2] } )
  i816.curveMultiplier = i817[3]
  i816.constantMin = i817[4]
  i816.constantMax = i817[5]
  return i816
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i818 = root || new pc.MinMaxGradient()
  var i819 = data
  i818.mode = i819[0]
  i818.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i819[1], i818.gradientMin)
  i818.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i819[2], i818.gradientMax)
  i818.colorMin = new pc.Color(i819[3], i819[4], i819[5], i819[6])
  i818.colorMax = new pc.Color(i819[7], i819[8], i819[9], i819[10])
  return i818
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i820 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i821 = data
  i820.mode = i821[0]
  var i823 = i821[1]
  var i822 = []
  for(var i = 0; i < i823.length; i += 1) {
    i822.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i823[i + 0]) );
  }
  i820.colorKeys = i822
  var i825 = i821[2]
  var i824 = []
  for(var i = 0; i < i825.length; i += 1) {
    i824.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i825[i + 0]) );
  }
  i820.alphaKeys = i824
  return i820
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i826 = root || new pc.ParticleSystemColorBySpeed()
  var i827 = data
  i826.enabled = !!i827[0]
  i826.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i827[1], i826.color)
  i826.range = new pc.Vec2( i827[2], i827[3] )
  return i826
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i830 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i831 = data
  i830.color = new pc.Color(i831[0], i831[1], i831[2], i831[3])
  i830.time = i831[4]
  return i830
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i834 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i835 = data
  i834.alpha = i835[0]
  i834.time = i835[1]
  return i834
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i836 = root || new pc.ParticleSystemColorOverLifetime()
  var i837 = data
  i836.enabled = !!i837[0]
  i836.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i837[1], i836.color)
  return i836
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i838 = root || new pc.ParticleSystemEmitter()
  var i839 = data
  i838.enabled = !!i839[0]
  i838.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i839[1], i838.rateOverTime)
  i838.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i839[2], i838.rateOverDistance)
  var i841 = i839[3]
  var i840 = []
  for(var i = 0; i < i841.length; i += 1) {
    i840.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i841[i + 0]) );
  }
  i838.bursts = i840
  return i838
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i844 = root || new pc.ParticleSystemBurst()
  var i845 = data
  i844.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i845[0], i844.count)
  i844.cycleCount = i845[1]
  i844.minCount = i845[2]
  i844.maxCount = i845[3]
  i844.repeatInterval = i845[4]
  i844.time = i845[5]
  return i844
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i846 = root || new pc.ParticleSystemRotationBySpeed()
  var i847 = data
  i846.enabled = !!i847[0]
  i846.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i847[1], i846.x)
  i846.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i847[2], i846.y)
  i846.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i847[3], i846.z)
  i846.separateAxes = !!i847[4]
  i846.range = new pc.Vec2( i847[5], i847[6] )
  return i846
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i848 = root || new pc.ParticleSystemRotationOverLifetime()
  var i849 = data
  i848.enabled = !!i849[0]
  i848.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i849[1], i848.x)
  i848.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i849[2], i848.y)
  i848.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i849[3], i848.z)
  i848.separateAxes = !!i849[4]
  return i848
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i850 = root || new pc.ParticleSystemShape()
  var i851 = data
  i850.enabled = !!i851[0]
  i850.shapeType = i851[1]
  i850.randomDirectionAmount = i851[2]
  i850.sphericalDirectionAmount = i851[3]
  i850.randomPositionAmount = i851[4]
  i850.alignToDirection = !!i851[5]
  i850.radius = i851[6]
  i850.radiusMode = i851[7]
  i850.radiusSpread = i851[8]
  i850.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i851[9], i850.radiusSpeed)
  i850.radiusThickness = i851[10]
  i850.angle = i851[11]
  i850.length = i851[12]
  i850.boxThickness = new pc.Vec3( i851[13], i851[14], i851[15] )
  i850.meshShapeType = i851[16]
  request.r(i851[17], i851[18], 0, i850, 'mesh')
  request.r(i851[19], i851[20], 0, i850, 'meshRenderer')
  request.r(i851[21], i851[22], 0, i850, 'skinnedMeshRenderer')
  i850.useMeshMaterialIndex = !!i851[23]
  i850.meshMaterialIndex = i851[24]
  i850.useMeshColors = !!i851[25]
  i850.normalOffset = i851[26]
  i850.arc = i851[27]
  i850.arcMode = i851[28]
  i850.arcSpread = i851[29]
  i850.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i851[30], i850.arcSpeed)
  i850.donutRadius = i851[31]
  i850.position = new pc.Vec3( i851[32], i851[33], i851[34] )
  i850.rotation = new pc.Vec3( i851[35], i851[36], i851[37] )
  i850.scale = new pc.Vec3( i851[38], i851[39], i851[40] )
  return i850
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i852 = root || new pc.ParticleSystemSizeBySpeed()
  var i853 = data
  i852.enabled = !!i853[0]
  i852.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i853[1], i852.x)
  i852.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i853[2], i852.y)
  i852.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i853[3], i852.z)
  i852.separateAxes = !!i853[4]
  i852.range = new pc.Vec2( i853[5], i853[6] )
  return i852
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i854 = root || new pc.ParticleSystemSizeOverLifetime()
  var i855 = data
  i854.enabled = !!i855[0]
  i854.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i855[1], i854.x)
  i854.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i855[2], i854.y)
  i854.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i855[3], i854.z)
  i854.separateAxes = !!i855[4]
  return i854
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i856 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i857 = data
  i856.enabled = !!i857[0]
  i856.mode = i857[1]
  i856.animation = i857[2]
  i856.numTilesX = i857[3]
  i856.numTilesY = i857[4]
  i856.useRandomRow = !!i857[5]
  i856.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i857[6], i856.frameOverTime)
  i856.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i857[7], i856.startFrame)
  i856.cycleCount = i857[8]
  i856.rowIndex = i857[9]
  i856.flipU = i857[10]
  i856.flipV = i857[11]
  i856.spriteCount = i857[12]
  var i859 = i857[13]
  var i858 = []
  for(var i = 0; i < i859.length; i += 2) {
  request.r(i859[i + 0], i859[i + 1], 2, i858, '')
  }
  i856.sprites = i858
  return i856
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i862 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i863 = data
  i862.enabled = !!i863[0]
  i862.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[1], i862.x)
  i862.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[2], i862.y)
  i862.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[3], i862.z)
  i862.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[4], i862.radial)
  i862.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[5], i862.speedModifier)
  i862.space = i863[6]
  i862.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[7], i862.orbitalX)
  i862.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[8], i862.orbitalY)
  i862.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[9], i862.orbitalZ)
  i862.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[10], i862.orbitalOffsetX)
  i862.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[11], i862.orbitalOffsetY)
  i862.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[12], i862.orbitalOffsetZ)
  return i862
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i864 = root || new pc.ParticleSystemNoise()
  var i865 = data
  i864.enabled = !!i865[0]
  i864.separateAxes = !!i865[1]
  i864.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i865[2], i864.strengthX)
  i864.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i865[3], i864.strengthY)
  i864.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i865[4], i864.strengthZ)
  i864.frequency = i865[5]
  i864.damping = !!i865[6]
  i864.octaveCount = i865[7]
  i864.octaveMultiplier = i865[8]
  i864.octaveScale = i865[9]
  i864.quality = i865[10]
  i864.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i865[11], i864.scrollSpeed)
  i864.scrollSpeedMultiplier = i865[12]
  i864.remapEnabled = !!i865[13]
  i864.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i865[14], i864.remapX)
  i864.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i865[15], i864.remapY)
  i864.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i865[16], i864.remapZ)
  i864.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i865[17], i864.positionAmount)
  i864.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i865[18], i864.rotationAmount)
  i864.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i865[19], i864.sizeAmount)
  return i864
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i866 = root || new pc.ParticleSystemInheritVelocity()
  var i867 = data
  i866.enabled = !!i867[0]
  i866.mode = i867[1]
  i866.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i867[2], i866.curve)
  return i866
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i868 = root || new pc.ParticleSystemForceOverLifetime()
  var i869 = data
  i868.enabled = !!i869[0]
  i868.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i869[1], i868.x)
  i868.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i869[2], i868.y)
  i868.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i869[3], i868.z)
  i868.space = i869[4]
  i868.randomized = !!i869[5]
  return i868
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i870 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i871 = data
  i870.enabled = !!i871[0]
  i870.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[1], i870.limit)
  i870.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[2], i870.limitX)
  i870.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[3], i870.limitY)
  i870.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[4], i870.limitZ)
  i870.dampen = i871[5]
  i870.separateAxes = !!i871[6]
  i870.space = i871[7]
  i870.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[8], i870.drag)
  i870.multiplyDragByParticleSize = !!i871[9]
  i870.multiplyDragByParticleVelocity = !!i871[10]
  return i870
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i872 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i873 = data
  request.r(i873[0], i873[1], 0, i872, 'mesh')
  i872.meshCount = i873[2]
  i872.activeVertexStreamsCount = i873[3]
  i872.alignment = i873[4]
  i872.renderMode = i873[5]
  i872.sortMode = i873[6]
  i872.lengthScale = i873[7]
  i872.velocityScale = i873[8]
  i872.cameraVelocityScale = i873[9]
  i872.normalDirection = i873[10]
  i872.sortingFudge = i873[11]
  i872.minParticleSize = i873[12]
  i872.maxParticleSize = i873[13]
  i872.pivot = new pc.Vec3( i873[14], i873[15], i873[16] )
  request.r(i873[17], i873[18], 0, i872, 'trailMaterial')
  i872.applyActiveColorSpace = !!i873[19]
  i872.enabled = !!i873[20]
  request.r(i873[21], i873[22], 0, i872, 'sharedMaterial')
  var i875 = i873[23]
  var i874 = []
  for(var i = 0; i < i875.length; i += 2) {
  request.r(i875[i + 0], i875[i + 1], 2, i874, '')
  }
  i872.sharedMaterials = i874
  i872.receiveShadows = !!i873[24]
  i872.shadowCastingMode = i873[25]
  i872.sortingLayerID = i873[26]
  i872.sortingOrder = i873[27]
  i872.lightmapIndex = i873[28]
  i872.lightmapSceneIndex = i873[29]
  i872.lightmapScaleOffset = new pc.Vec4( i873[30], i873[31], i873[32], i873[33] )
  i872.lightProbeUsage = i873[34]
  i872.reflectionProbeUsage = i873[35]
  return i872
}

Deserializers["Playable.AudioManager"] = function (request, data, root) {
  var i876 = root || request.c( 'Playable.AudioManager' )
  var i877 = data
  var i879 = i877[0]
  var i878 = new (System.Collections.Generic.List$1(Bridge.ns('Playable.SoundData')))
  for(var i = 0; i < i879.length; i += 1) {
    i878.add(request.d('Playable.SoundData', i879[i + 0]));
  }
  i876._sounds = i878
  request.r(i877[1], i877[2], 0, i876, '_audioMusic')
  request.r(i877[3], i877[4], 0, i876, '_audioSound')
  return i876
}

Deserializers["Playable.SoundData"] = function (request, data, root) {
  var i882 = root || request.c( 'Playable.SoundData' )
  var i883 = data
  i882.Type = i883[0]
  request.r(i883[1], i883[2], 0, i882, 'Clip')
  return i882
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i884 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i885 = data
  request.r(i885[0], i885[1], 0, i884, 'm_FirstSelected')
  i884.m_sendNavigationEvents = !!i885[2]
  i884.m_DragThreshold = i885[3]
  return i884
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i886 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i887 = data
  i886.m_HorizontalAxis = i887[0]
  i886.m_VerticalAxis = i887[1]
  i886.m_SubmitButton = i887[2]
  i886.m_CancelButton = i887[3]
  i886.m_InputActionsPerSecond = i887[4]
  i886.m_RepeatDelay = i887[5]
  i886.m_ForceModuleActive = !!i887[6]
  i886.m_SendPointerHoverToParent = !!i887[7]
  return i886
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i888 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i889 = data
  i888.ambientIntensity = i889[0]
  i888.reflectionIntensity = i889[1]
  i888.ambientMode = i889[2]
  i888.ambientLight = new pc.Color(i889[3], i889[4], i889[5], i889[6])
  i888.ambientSkyColor = new pc.Color(i889[7], i889[8], i889[9], i889[10])
  i888.ambientGroundColor = new pc.Color(i889[11], i889[12], i889[13], i889[14])
  i888.ambientEquatorColor = new pc.Color(i889[15], i889[16], i889[17], i889[18])
  i888.fogColor = new pc.Color(i889[19], i889[20], i889[21], i889[22])
  i888.fogEndDistance = i889[23]
  i888.fogStartDistance = i889[24]
  i888.fogDensity = i889[25]
  i888.fog = !!i889[26]
  request.r(i889[27], i889[28], 0, i888, 'skybox')
  i888.fogMode = i889[29]
  var i891 = i889[30]
  var i890 = []
  for(var i = 0; i < i891.length; i += 1) {
    i890.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i891[i + 0]) );
  }
  i888.lightmaps = i890
  i888.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i889[31], i888.lightProbes)
  i888.lightmapsMode = i889[32]
  i888.mixedBakeMode = i889[33]
  i888.environmentLightingMode = i889[34]
  i888.ambientProbe = new pc.SphericalHarmonicsL2(i889[35])
  request.r(i889[36], i889[37], 0, i888, 'customReflection')
  request.r(i889[38], i889[39], 0, i888, 'defaultReflection')
  i888.defaultReflectionMode = i889[40]
  i888.defaultReflectionResolution = i889[41]
  i888.sunLightObjectId = i889[42]
  i888.pixelLightCount = i889[43]
  i888.defaultReflectionHDR = !!i889[44]
  i888.hasLightDataAsset = !!i889[45]
  i888.hasManualGenerate = !!i889[46]
  return i888
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i894 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i895 = data
  request.r(i895[0], i895[1], 0, i894, 'lightmapColor')
  request.r(i895[2], i895[3], 0, i894, 'lightmapDirection')
  request.r(i895[4], i895[5], 0, i894, 'shadowMask')
  return i894
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i896 = root || new UnityEngine.LightProbes()
  var i897 = data
  return i896
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i904 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i905 = data
  var i907 = i905[0]
  var i906 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i907.length; i += 1) {
    i906.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i907[i + 0]));
  }
  i904.ShaderCompilationErrors = i906
  i904.name = i905[1]
  i904.guid = i905[2]
  var i909 = i905[3]
  var i908 = []
  for(var i = 0; i < i909.length; i += 1) {
    i908.push( i909[i + 0] );
  }
  i904.shaderDefinedKeywords = i908
  var i911 = i905[4]
  var i910 = []
  for(var i = 0; i < i911.length; i += 1) {
    i910.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i911[i + 0]) );
  }
  i904.passes = i910
  var i913 = i905[5]
  var i912 = []
  for(var i = 0; i < i913.length; i += 1) {
    i912.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i913[i + 0]) );
  }
  i904.usePasses = i912
  var i915 = i905[6]
  var i914 = []
  for(var i = 0; i < i915.length; i += 1) {
    i914.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i915[i + 0]) );
  }
  i904.defaultParameterValues = i914
  request.r(i905[7], i905[8], 0, i904, 'unityFallbackShader')
  i904.readDepth = !!i905[9]
  i904.hasDepthOnlyPass = !!i905[10]
  i904.isCreatedByShaderGraph = !!i905[11]
  i904.disableBatching = !!i905[12]
  i904.compiled = !!i905[13]
  return i904
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i918 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i919 = data
  i918.shaderName = i919[0]
  i918.errorMessage = i919[1]
  return i918
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i922 = root || new pc.UnityShaderPass()
  var i923 = data
  i922.id = i923[0]
  i922.subShaderIndex = i923[1]
  i922.name = i923[2]
  i922.passType = i923[3]
  i922.grabPassTextureName = i923[4]
  i922.usePass = !!i923[5]
  i922.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i923[6], i922.zTest)
  i922.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i923[7], i922.zWrite)
  i922.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i923[8], i922.culling)
  i922.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i923[9], i922.blending)
  i922.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i923[10], i922.alphaBlending)
  i922.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i923[11], i922.colorWriteMask)
  i922.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i923[12], i922.offsetUnits)
  i922.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i923[13], i922.offsetFactor)
  i922.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i923[14], i922.stencilRef)
  i922.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i923[15], i922.stencilReadMask)
  i922.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i923[16], i922.stencilWriteMask)
  i922.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i923[17], i922.stencilOp)
  i922.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i923[18], i922.stencilOpFront)
  i922.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i923[19], i922.stencilOpBack)
  var i925 = i923[20]
  var i924 = []
  for(var i = 0; i < i925.length; i += 1) {
    i924.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i925[i + 0]) );
  }
  i922.tags = i924
  var i927 = i923[21]
  var i926 = []
  for(var i = 0; i < i927.length; i += 1) {
    i926.push( i927[i + 0] );
  }
  i922.passDefinedKeywords = i926
  var i929 = i923[22]
  var i928 = []
  for(var i = 0; i < i929.length; i += 1) {
    i928.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i929[i + 0]) );
  }
  i922.passDefinedKeywordGroups = i928
  var i931 = i923[23]
  var i930 = []
  for(var i = 0; i < i931.length; i += 1) {
    i930.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i931[i + 0]) );
  }
  i922.variants = i930
  var i933 = i923[24]
  var i932 = []
  for(var i = 0; i < i933.length; i += 1) {
    i932.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i933[i + 0]) );
  }
  i922.excludedVariants = i932
  i922.hasDepthReader = !!i923[25]
  return i922
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i934 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i935 = data
  i934.val = i935[0]
  i934.name = i935[1]
  return i934
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i936 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i937 = data
  i936.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i937[0], i936.src)
  i936.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i937[1], i936.dst)
  i936.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i937[2], i936.op)
  return i936
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i938 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i939 = data
  i938.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i939[0], i938.pass)
  i938.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i939[1], i938.fail)
  i938.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i939[2], i938.zFail)
  i938.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i939[3], i938.comp)
  return i938
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i942 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i943 = data
  i942.name = i943[0]
  i942.value = i943[1]
  return i942
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i946 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i947 = data
  var i949 = i947[0]
  var i948 = []
  for(var i = 0; i < i949.length; i += 1) {
    i948.push( i949[i + 0] );
  }
  i946.keywords = i948
  i946.hasDiscard = !!i947[1]
  return i946
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i952 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i953 = data
  i952.passId = i953[0]
  i952.subShaderIndex = i953[1]
  var i955 = i953[2]
  var i954 = []
  for(var i = 0; i < i955.length; i += 1) {
    i954.push( i955[i + 0] );
  }
  i952.keywords = i954
  i952.vertexProgram = i953[3]
  i952.fragmentProgram = i953[4]
  i952.exportedForWebGl2 = !!i953[5]
  i952.readDepth = !!i953[6]
  return i952
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i958 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i959 = data
  request.r(i959[0], i959[1], 0, i958, 'shader')
  i958.pass = i959[2]
  return i958
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i962 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i963 = data
  i962.name = i963[0]
  i962.type = i963[1]
  i962.value = new pc.Vec4( i963[2], i963[3], i963[4], i963[5] )
  i962.textureValue = i963[6]
  i962.shaderPropertyFlag = i963[7]
  return i962
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i964 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i965 = data
  i964.name = i965[0]
  request.r(i965[1], i965[2], 0, i964, 'texture')
  i964.aabb = i965[3]
  i964.vertices = i965[4]
  i964.triangles = i965[5]
  i964.textureRect = UnityEngine.Rect.MinMaxRect(i965[6], i965[7], i965[8], i965[9])
  i964.packedRect = UnityEngine.Rect.MinMaxRect(i965[10], i965[11], i965[12], i965[13])
  i964.border = new pc.Vec4( i965[14], i965[15], i965[16], i965[17] )
  i964.transparency = i965[18]
  i964.bounds = i965[19]
  i964.pixelsPerUnit = i965[20]
  i964.textureWidth = i965[21]
  i964.textureHeight = i965[22]
  i964.nativeSize = new pc.Vec2( i965[23], i965[24] )
  i964.pivot = new pc.Vec2( i965[25], i965[26] )
  i964.textureRectOffset = new pc.Vec2( i965[27], i965[28] )
  return i964
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i966 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i967 = data
  i966.name = i967[0]
  return i966
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i968 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i969 = data
  i968.name = i969[0]
  i968.ascent = i969[1]
  i968.originalLineHeight = i969[2]
  i968.fontSize = i969[3]
  var i971 = i969[4]
  var i970 = []
  for(var i = 0; i < i971.length; i += 1) {
    i970.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i971[i + 0]) );
  }
  i968.characterInfo = i970
  request.r(i969[5], i969[6], 0, i968, 'texture')
  i968.originalFontSize = i969[7]
  return i968
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i974 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i975 = data
  i974.index = i975[0]
  i974.advance = i975[1]
  i974.bearing = i975[2]
  i974.glyphWidth = i975[3]
  i974.glyphHeight = i975[4]
  i974.minX = i975[5]
  i974.maxX = i975[6]
  i974.minY = i975[7]
  i974.maxY = i975[8]
  i974.uvBottomLeftX = i975[9]
  i974.uvBottomLeftY = i975[10]
  i974.uvBottomRightX = i975[11]
  i974.uvBottomRightY = i975[12]
  i974.uvTopLeftX = i975[13]
  i974.uvTopLeftY = i975[14]
  i974.uvTopRightX = i975[15]
  i974.uvTopRightY = i975[16]
  return i974
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i976 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i977 = data
  i976.name = i977[0]
  i976.bytes64 = i977[1]
  i976.data = i977[2]
  return i976
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i978 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i979 = data
  i978.normalStyle = i979[0]
  i978.normalSpacingOffset = i979[1]
  i978.boldStyle = i979[2]
  i978.boldSpacing = i979[3]
  i978.italicStyle = i979[4]
  i978.tabSize = i979[5]
  request.r(i979[6], i979[7], 0, i978, 'atlas')
  i978.m_SourceFontFileGUID = i979[8]
  i978.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i979[9], i978.m_CreationSettings)
  request.r(i979[10], i979[11], 0, i978, 'm_SourceFontFile')
  i978.m_SourceFontFilePath = i979[12]
  i978.m_AtlasPopulationMode = i979[13]
  i978.InternalDynamicOS = !!i979[14]
  var i981 = i979[15]
  var i980 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i981.length; i += 1) {
    i980.add(request.d('UnityEngine.TextCore.Glyph', i981[i + 0]));
  }
  i978.m_GlyphTable = i980
  var i983 = i979[16]
  var i982 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i983.length; i += 1) {
    i982.add(request.d('TMPro.TMP_Character', i983[i + 0]));
  }
  i978.m_CharacterTable = i982
  var i985 = i979[17]
  var i984 = []
  for(var i = 0; i < i985.length; i += 2) {
  request.r(i985[i + 0], i985[i + 1], 2, i984, '')
  }
  i978.m_AtlasTextures = i984
  i978.m_AtlasTextureIndex = i979[18]
  i978.m_IsMultiAtlasTexturesEnabled = !!i979[19]
  i978.m_GetFontFeatures = !!i979[20]
  i978.m_ClearDynamicDataOnBuild = !!i979[21]
  i978.m_AtlasWidth = i979[22]
  i978.m_AtlasHeight = i979[23]
  i978.m_AtlasPadding = i979[24]
  i978.m_AtlasRenderMode = i979[25]
  var i987 = i979[26]
  var i986 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i987.length; i += 1) {
    i986.add(request.d('UnityEngine.TextCore.GlyphRect', i987[i + 0]));
  }
  i978.m_UsedGlyphRects = i986
  var i989 = i979[27]
  var i988 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i989.length; i += 1) {
    i988.add(request.d('UnityEngine.TextCore.GlyphRect', i989[i + 0]));
  }
  i978.m_FreeGlyphRects = i988
  i978.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i979[28], i978.m_FontFeatureTable)
  i978.m_ShouldReimportFontFeatures = !!i979[29]
  var i991 = i979[30]
  var i990 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i991.length; i += 2) {
  request.r(i991[i + 0], i991[i + 1], 1, i990, '')
  }
  i978.m_FallbackFontAssetTable = i990
  var i993 = i979[31]
  var i992 = []
  for(var i = 0; i < i993.length; i += 1) {
    i992.push( request.d('TMPro.TMP_FontWeightPair', i993[i + 0]) );
  }
  i978.m_FontWeightTable = i992
  var i995 = i979[32]
  var i994 = []
  for(var i = 0; i < i995.length; i += 1) {
    i994.push( request.d('TMPro.TMP_FontWeightPair', i995[i + 0]) );
  }
  i978.fontWeights = i994
  i978.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i979[33], i978.m_fontInfo)
  var i997 = i979[34]
  var i996 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i997.length; i += 1) {
    i996.add(request.d('TMPro.TMP_Glyph', i997[i + 0]));
  }
  i978.m_glyphInfoList = i996
  i978.m_KerningTable = request.d('TMPro.KerningTable', i979[35], i978.m_KerningTable)
  var i999 = i979[36]
  var i998 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i999.length; i += 2) {
  request.r(i999[i + 0], i999[i + 1], 1, i998, '')
  }
  i978.fallbackFontAssets = i998
  i978.m_Version = i979[37]
  i978.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i979[38], i978.m_FaceInfo)
  request.r(i979[39], i979[40], 0, i978, 'm_Material')
  return i978
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1000 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1001 = data
  i1000.sourceFontFileName = i1001[0]
  i1000.sourceFontFileGUID = i1001[1]
  i1000.faceIndex = i1001[2]
  i1000.pointSizeSamplingMode = i1001[3]
  i1000.pointSize = i1001[4]
  i1000.padding = i1001[5]
  i1000.paddingMode = i1001[6]
  i1000.packingMode = i1001[7]
  i1000.atlasWidth = i1001[8]
  i1000.atlasHeight = i1001[9]
  i1000.characterSetSelectionMode = i1001[10]
  i1000.characterSequence = i1001[11]
  i1000.referencedFontAssetGUID = i1001[12]
  i1000.referencedTextAssetGUID = i1001[13]
  i1000.fontStyle = i1001[14]
  i1000.fontStyleModifier = i1001[15]
  i1000.renderMode = i1001[16]
  i1000.includeFontFeatures = !!i1001[17]
  return i1000
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1004 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1005 = data
  i1004.m_Index = i1005[0]
  i1004.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1005[1], i1004.m_Metrics)
  i1004.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1005[2], i1004.m_GlyphRect)
  i1004.m_Scale = i1005[3]
  i1004.m_AtlasIndex = i1005[4]
  i1004.m_ClassDefinitionType = i1005[5]
  return i1004
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1006 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1007 = data
  i1006.m_Width = i1007[0]
  i1006.m_Height = i1007[1]
  i1006.m_HorizontalBearingX = i1007[2]
  i1006.m_HorizontalBearingY = i1007[3]
  i1006.m_HorizontalAdvance = i1007[4]
  return i1006
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1008 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1009 = data
  i1008.m_X = i1009[0]
  i1008.m_Y = i1009[1]
  i1008.m_Width = i1009[2]
  i1008.m_Height = i1009[3]
  return i1008
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1012 = root || request.c( 'TMPro.TMP_Character' )
  var i1013 = data
  i1012.m_ElementType = i1013[0]
  i1012.m_Unicode = i1013[1]
  i1012.m_GlyphIndex = i1013[2]
  i1012.m_Scale = i1013[3]
  return i1012
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1018 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1019 = data
  var i1021 = i1019[0]
  var i1020 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i1021.length; i += 1) {
    i1020.add(request.d('TMPro.MultipleSubstitutionRecord', i1021[i + 0]));
  }
  i1018.m_MultipleSubstitutionRecords = i1020
  var i1023 = i1019[1]
  var i1022 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i1023.length; i += 1) {
    i1022.add(request.d('TMPro.LigatureSubstitutionRecord', i1023[i + 0]));
  }
  i1018.m_LigatureSubstitutionRecords = i1022
  var i1025 = i1019[2]
  var i1024 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1025.length; i += 1) {
    i1024.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i1025[i + 0]));
  }
  i1018.m_GlyphPairAdjustmentRecords = i1024
  var i1027 = i1019[3]
  var i1026 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i1027.length; i += 1) {
    i1026.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i1027[i + 0]));
  }
  i1018.m_MarkToBaseAdjustmentRecords = i1026
  var i1029 = i1019[4]
  var i1028 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i1029.length; i += 1) {
    i1028.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i1029[i + 0]));
  }
  i1018.m_MarkToMarkAdjustmentRecords = i1028
  return i1018
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i1032 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i1033 = data
  i1032.m_TargetGlyphID = i1033[0]
  i1032.m_SubstituteGlyphIDs = i1033[1]
  return i1032
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i1036 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i1037 = data
  i1036.m_ComponentGlyphIDs = i1037[0]
  i1036.m_LigatureGlyphID = i1037[1]
  return i1036
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1040 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i1041 = data
  i1040.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1041[0], i1040.m_FirstAdjustmentRecord)
  i1040.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1041[1], i1040.m_SecondAdjustmentRecord)
  i1040.m_FeatureLookupFlags = i1041[2]
  return i1040
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i1044 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i1045 = data
  i1044.m_BaseGlyphID = i1045[0]
  i1044.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1045[1], i1044.m_BaseGlyphAnchorPoint)
  i1044.m_MarkGlyphID = i1045[2]
  i1044.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1045[3], i1044.m_MarkPositionAdjustment)
  return i1044
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1048 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1049 = data
  i1048.m_BaseMarkGlyphID = i1049[0]
  i1048.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1049[1], i1048.m_BaseMarkGlyphAnchorPoint)
  i1048.m_CombiningMarkGlyphID = i1049[2]
  i1048.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1049[3], i1048.m_CombiningMarkPositionAdjustment)
  return i1048
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1054 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1055 = data
  request.r(i1055[0], i1055[1], 0, i1054, 'regularTypeface')
  request.r(i1055[2], i1055[3], 0, i1054, 'italicTypeface')
  return i1054
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1056 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1057 = data
  i1056.Name = i1057[0]
  i1056.PointSize = i1057[1]
  i1056.Scale = i1057[2]
  i1056.CharacterCount = i1057[3]
  i1056.LineHeight = i1057[4]
  i1056.Baseline = i1057[5]
  i1056.Ascender = i1057[6]
  i1056.CapHeight = i1057[7]
  i1056.Descender = i1057[8]
  i1056.CenterLine = i1057[9]
  i1056.SuperscriptOffset = i1057[10]
  i1056.SubscriptOffset = i1057[11]
  i1056.SubSize = i1057[12]
  i1056.Underline = i1057[13]
  i1056.UnderlineThickness = i1057[14]
  i1056.strikethrough = i1057[15]
  i1056.strikethroughThickness = i1057[16]
  i1056.TabWidth = i1057[17]
  i1056.Padding = i1057[18]
  i1056.AtlasWidth = i1057[19]
  i1056.AtlasHeight = i1057[20]
  return i1056
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1060 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1061 = data
  i1060.id = i1061[0]
  i1060.x = i1061[1]
  i1060.y = i1061[2]
  i1060.width = i1061[3]
  i1060.height = i1061[4]
  i1060.xOffset = i1061[5]
  i1060.yOffset = i1061[6]
  i1060.xAdvance = i1061[7]
  i1060.scale = i1061[8]
  return i1060
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1062 = root || request.c( 'TMPro.KerningTable' )
  var i1063 = data
  var i1065 = i1063[0]
  var i1064 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1065.length; i += 1) {
    i1064.add(request.d('TMPro.KerningPair', i1065[i + 0]));
  }
  i1062.kerningPairs = i1064
  return i1062
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1068 = root || request.c( 'TMPro.KerningPair' )
  var i1069 = data
  i1068.xOffset = i1069[0]
  i1068.m_FirstGlyph = i1069[1]
  i1068.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1069[2], i1068.m_FirstGlyphAdjustments)
  i1068.m_SecondGlyph = i1069[3]
  i1068.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1069[4], i1068.m_SecondGlyphAdjustments)
  i1068.m_IgnoreSpacingAdjustments = !!i1069[5]
  return i1068
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1070 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1071 = data
  i1070.m_FaceIndex = i1071[0]
  i1070.m_FamilyName = i1071[1]
  i1070.m_StyleName = i1071[2]
  i1070.m_PointSize = i1071[3]
  i1070.m_Scale = i1071[4]
  i1070.m_UnitsPerEM = i1071[5]
  i1070.m_LineHeight = i1071[6]
  i1070.m_AscentLine = i1071[7]
  i1070.m_CapLine = i1071[8]
  i1070.m_MeanLine = i1071[9]
  i1070.m_Baseline = i1071[10]
  i1070.m_DescentLine = i1071[11]
  i1070.m_SuperscriptOffset = i1071[12]
  i1070.m_SuperscriptSize = i1071[13]
  i1070.m_SubscriptOffset = i1071[14]
  i1070.m_SubscriptSize = i1071[15]
  i1070.m_UnderlineOffset = i1071[16]
  i1070.m_UnderlineThickness = i1071[17]
  i1070.m_StrikethroughOffset = i1071[18]
  i1070.m_StrikethroughThickness = i1071[19]
  i1070.m_TabWidth = i1071[20]
  return i1070
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i1072 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i1073 = data
  var i1075 = i1073[0]
  var i1074 = []
  for(var i = 0; i < i1075.length; i += 2) {
  request.r(i1075[i + 0], i1075[i + 1], 2, i1074, '')
  }
  i1072.atlasAssets = i1074
  i1072.scale = i1073[1]
  request.r(i1073[2], i1073[3], 0, i1072, 'skeletonJSON')
  i1072.isUpgradingBlendModeMaterials = !!i1073[4]
  i1072.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i1073[5], i1072.blendModeMaterials)
  var i1077 = i1073[6]
  var i1076 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i1077.length; i += 2) {
  request.r(i1077[i + 0], i1077[i + 1], 1, i1076, '')
  }
  i1072.skeletonDataModifiers = i1076
  var i1079 = i1073[7]
  var i1078 = []
  for(var i = 0; i < i1079.length; i += 1) {
    i1078.push( i1079[i + 0] );
  }
  i1072.fromAnimation = i1078
  var i1081 = i1073[8]
  var i1080 = []
  for(var i = 0; i < i1081.length; i += 1) {
    i1080.push( i1081[i + 0] );
  }
  i1072.toAnimation = i1080
  i1072.duration = i1073[9]
  i1072.defaultMix = i1073[10]
  request.r(i1073[11], i1073[12], 0, i1072, 'controller')
  return i1072
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i1084 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i1085 = data
  i1084.applyAdditiveMaterial = !!i1085[0]
  var i1087 = i1085[1]
  var i1086 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1087.length; i += 1) {
    i1086.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1087[i + 0]));
  }
  i1084.additiveMaterials = i1086
  var i1089 = i1085[2]
  var i1088 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1089.length; i += 1) {
    i1088.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1089[i + 0]));
  }
  i1084.multiplyMaterials = i1088
  var i1091 = i1085[3]
  var i1090 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1091.length; i += 1) {
    i1090.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1091[i + 0]));
  }
  i1084.screenMaterials = i1090
  i1084.requiresBlendModeMaterials = !!i1085[4]
  return i1084
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i1094 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i1095 = data
  i1094.pageName = i1095[0]
  request.r(i1095[1], i1095[2], 0, i1094, 'material')
  return i1094
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i1098 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i1099 = data
  request.r(i1099[0], i1099[1], 0, i1098, 'atlasFile')
  var i1101 = i1099[2]
  var i1100 = []
  for(var i = 0; i < i1101.length; i += 2) {
  request.r(i1101[i + 0], i1101[i + 1], 2, i1100, '')
  }
  i1098.materials = i1100
  i1098.textureLoadingMode = i1099[3]
  request.r(i1099[4], i1099[5], 0, i1098, 'onDemandTextureLoader')
  return i1098
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i1102 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i1103 = data
  i1102.useSafeMode = !!i1103[0]
  i1102.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i1103[1], i1102.safeModeOptions)
  i1102.timeScale = i1103[2]
  i1102.unscaledTimeScale = i1103[3]
  i1102.useSmoothDeltaTime = !!i1103[4]
  i1102.maxSmoothUnscaledTime = i1103[5]
  i1102.rewindCallbackMode = i1103[6]
  i1102.showUnityEditorReport = !!i1103[7]
  i1102.logBehaviour = i1103[8]
  i1102.drawGizmos = !!i1103[9]
  i1102.defaultRecyclable = !!i1103[10]
  i1102.defaultAutoPlay = i1103[11]
  i1102.defaultUpdateType = i1103[12]
  i1102.defaultTimeScaleIndependent = !!i1103[13]
  i1102.defaultEaseType = i1103[14]
  i1102.defaultEaseOvershootOrAmplitude = i1103[15]
  i1102.defaultEasePeriod = i1103[16]
  i1102.defaultAutoKill = !!i1103[17]
  i1102.defaultLoopType = i1103[18]
  i1102.debugMode = !!i1103[19]
  i1102.debugStoreTargetId = !!i1103[20]
  i1102.showPreviewPanel = !!i1103[21]
  i1102.storeSettingsLocation = i1103[22]
  i1102.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i1103[23], i1102.modules)
  i1102.createASMDEF = !!i1103[24]
  i1102.showPlayingTweens = !!i1103[25]
  i1102.showPausedTweens = !!i1103[26]
  return i1102
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i1104 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i1105 = data
  i1104.logBehaviour = i1105[0]
  i1104.nestedTweenFailureBehaviour = i1105[1]
  return i1104
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i1106 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i1107 = data
  i1106.showPanel = !!i1107[0]
  i1106.audioEnabled = !!i1107[1]
  i1106.physicsEnabled = !!i1107[2]
  i1106.physics2DEnabled = !!i1107[3]
  i1106.spriteEnabled = !!i1107[4]
  i1106.uiEnabled = !!i1107[5]
  i1106.uiToolkitEnabled = !!i1107[6]
  i1106.textMeshProEnabled = !!i1107[7]
  i1106.tk2DEnabled = !!i1107[8]
  i1106.deAudioEnabled = !!i1107[9]
  i1106.deUnityExtendedEnabled = !!i1107[10]
  i1106.epoOutlineEnabled = !!i1107[11]
  return i1106
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1108 = root || request.c( 'TMPro.TMP_Settings' )
  var i1109 = data
  i1108.assetVersion = i1109[0]
  i1108.m_TextWrappingMode = i1109[1]
  i1108.m_enableKerning = !!i1109[2]
  var i1111 = i1109[3]
  var i1110 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1111.length; i += 1) {
    i1110.add(i1111[i + 0]);
  }
  i1108.m_ActiveFontFeatures = i1110
  i1108.m_enableExtraPadding = !!i1109[4]
  i1108.m_enableTintAllSprites = !!i1109[5]
  i1108.m_enableParseEscapeCharacters = !!i1109[6]
  i1108.m_EnableRaycastTarget = !!i1109[7]
  i1108.m_GetFontFeaturesAtRuntime = !!i1109[8]
  i1108.m_missingGlyphCharacter = i1109[9]
  i1108.m_ClearDynamicDataOnBuild = !!i1109[10]
  i1108.m_warningsDisabled = !!i1109[11]
  request.r(i1109[12], i1109[13], 0, i1108, 'm_defaultFontAsset')
  i1108.m_defaultFontAssetPath = i1109[14]
  i1108.m_defaultFontSize = i1109[15]
  i1108.m_defaultAutoSizeMinRatio = i1109[16]
  i1108.m_defaultAutoSizeMaxRatio = i1109[17]
  i1108.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1109[18], i1109[19] )
  i1108.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1109[20], i1109[21] )
  i1108.m_autoSizeTextContainer = !!i1109[22]
  i1108.m_IsTextObjectScaleStatic = !!i1109[23]
  var i1113 = i1109[24]
  var i1112 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1113.length; i += 2) {
  request.r(i1113[i + 0], i1113[i + 1], 1, i1112, '')
  }
  i1108.m_fallbackFontAssets = i1112
  i1108.m_matchMaterialPreset = !!i1109[25]
  i1108.m_HideSubTextObjects = !!i1109[26]
  request.r(i1109[27], i1109[28], 0, i1108, 'm_defaultSpriteAsset')
  i1108.m_defaultSpriteAssetPath = i1109[29]
  i1108.m_enableEmojiSupport = !!i1109[30]
  i1108.m_MissingCharacterSpriteUnicode = i1109[31]
  var i1115 = i1109[32]
  var i1114 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1115.length; i += 2) {
  request.r(i1115[i + 0], i1115[i + 1], 1, i1114, '')
  }
  i1108.m_EmojiFallbackTextAssets = i1114
  i1108.m_defaultColorGradientPresetsPath = i1109[33]
  request.r(i1109[34], i1109[35], 0, i1108, 'm_defaultStyleSheet')
  i1108.m_StyleSheetsResourcePath = i1109[36]
  request.r(i1109[37], i1109[38], 0, i1108, 'm_leadingCharacters')
  request.r(i1109[39], i1109[40], 0, i1108, 'm_followingCharacters')
  i1108.m_UseModernHangulLineBreakingRules = !!i1109[41]
  return i1108
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1118 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1119 = data
  i1118.m_GlyphIndex = i1119[0]
  i1118.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1119[1], i1118.m_GlyphValueRecord)
  return i1118
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1120 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1121 = data
  i1120.m_XPlacement = i1121[0]
  i1120.m_YPlacement = i1121[1]
  i1120.m_XAdvance = i1121[2]
  i1120.m_YAdvance = i1121[3]
  return i1120
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1122 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1123 = data
  request.r(i1123[0], i1123[1], 0, i1122, 'spriteSheet')
  var i1125 = i1123[2]
  var i1124 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1125.length; i += 1) {
    i1124.add(request.d('TMPro.TMP_Sprite', i1125[i + 0]));
  }
  i1122.spriteInfoList = i1124
  var i1127 = i1123[3]
  var i1126 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1127.length; i += 2) {
  request.r(i1127[i + 0], i1127[i + 1], 1, i1126, '')
  }
  i1122.fallbackSpriteAssets = i1126
  var i1129 = i1123[4]
  var i1128 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1129.length; i += 1) {
    i1128.add(request.d('TMPro.TMP_SpriteCharacter', i1129[i + 0]));
  }
  i1122.m_SpriteCharacterTable = i1128
  var i1131 = i1123[5]
  var i1130 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1131.length; i += 1) {
    i1130.add(request.d('TMPro.TMP_SpriteGlyph', i1131[i + 0]));
  }
  i1122.m_GlyphTable = i1130
  i1122.m_Version = i1123[6]
  i1122.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1123[7], i1122.m_FaceInfo)
  request.r(i1123[8], i1123[9], 0, i1122, 'm_Material')
  return i1122
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1134 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1135 = data
  i1134.name = i1135[0]
  i1134.hashCode = i1135[1]
  i1134.unicode = i1135[2]
  i1134.pivot = new pc.Vec2( i1135[3], i1135[4] )
  request.r(i1135[5], i1135[6], 0, i1134, 'sprite')
  i1134.id = i1135[7]
  i1134.x = i1135[8]
  i1134.y = i1135[9]
  i1134.width = i1135[10]
  i1134.height = i1135[11]
  i1134.xOffset = i1135[12]
  i1134.yOffset = i1135[13]
  i1134.xAdvance = i1135[14]
  i1134.scale = i1135[15]
  return i1134
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1140 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1141 = data
  i1140.m_Name = i1141[0]
  i1140.m_ElementType = i1141[1]
  i1140.m_Unicode = i1141[2]
  i1140.m_GlyphIndex = i1141[3]
  i1140.m_Scale = i1141[4]
  return i1140
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1144 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1145 = data
  request.r(i1145[0], i1145[1], 0, i1144, 'sprite')
  i1144.m_Index = i1145[2]
  i1144.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1145[3], i1144.m_Metrics)
  i1144.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1145[4], i1144.m_GlyphRect)
  i1144.m_Scale = i1145[5]
  i1144.m_AtlasIndex = i1145[6]
  i1144.m_ClassDefinitionType = i1145[7]
  return i1144
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1146 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1147 = data
  var i1149 = i1147[0]
  var i1148 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1149.length; i += 1) {
    i1148.add(request.d('TMPro.TMP_Style', i1149[i + 0]));
  }
  i1146.m_StyleList = i1148
  return i1146
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1152 = root || request.c( 'TMPro.TMP_Style' )
  var i1153 = data
  i1152.m_Name = i1153[0]
  i1152.m_HashCode = i1153[1]
  i1152.m_OpeningDefinition = i1153[2]
  i1152.m_ClosingDefinition = i1153[3]
  i1152.m_OpeningTagArray = i1153[4]
  i1152.m_ClosingTagArray = i1153[5]
  return i1152
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1154 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1155 = data
  var i1157 = i1155[0]
  var i1156 = []
  for(var i = 0; i < i1157.length; i += 1) {
    i1156.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1157[i + 0]) );
  }
  i1154.files = i1156
  i1154.componentToPrefabIds = i1155[1]
  return i1154
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1160 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1161 = data
  i1160.path = i1161[0]
  request.r(i1161[1], i1161[2], 0, i1160, 'unityObject')
  return i1160
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1162 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1163 = data
  var i1165 = i1163[0]
  var i1164 = []
  for(var i = 0; i < i1165.length; i += 1) {
    i1164.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1165[i + 0]) );
  }
  i1162.scriptsExecutionOrder = i1164
  var i1167 = i1163[1]
  var i1166 = []
  for(var i = 0; i < i1167.length; i += 1) {
    i1166.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1167[i + 0]) );
  }
  i1162.sortingLayers = i1166
  var i1169 = i1163[2]
  var i1168 = []
  for(var i = 0; i < i1169.length; i += 1) {
    i1168.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1169[i + 0]) );
  }
  i1162.cullingLayers = i1168
  i1162.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1163[3], i1162.timeSettings)
  i1162.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1163[4], i1162.physicsSettings)
  i1162.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1163[5], i1162.physics2DSettings)
  i1162.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1163[6], i1162.qualitySettings)
  i1162.enableRealtimeShadows = !!i1163[7]
  i1162.enableAutoInstancing = !!i1163[8]
  i1162.enableStaticBatching = !!i1163[9]
  i1162.enableDynamicBatching = !!i1163[10]
  i1162.usePreservativeDynamicBatching = !!i1163[11]
  i1162.lightmapEncodingQuality = i1163[12]
  i1162.desiredColorSpace = i1163[13]
  var i1171 = i1163[14]
  var i1170 = []
  for(var i = 0; i < i1171.length; i += 1) {
    i1170.push( i1171[i + 0] );
  }
  i1162.allTags = i1170
  return i1162
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1174 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1175 = data
  i1174.name = i1175[0]
  i1174.value = i1175[1]
  return i1174
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1178 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1179 = data
  i1178.id = i1179[0]
  i1178.name = i1179[1]
  i1178.value = i1179[2]
  return i1178
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1182 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1183 = data
  i1182.id = i1183[0]
  i1182.name = i1183[1]
  return i1182
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1184 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1185 = data
  i1184.fixedDeltaTime = i1185[0]
  i1184.maximumDeltaTime = i1185[1]
  i1184.timeScale = i1185[2]
  i1184.maximumParticleTimestep = i1185[3]
  return i1184
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1186 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1187 = data
  i1186.gravity = new pc.Vec3( i1187[0], i1187[1], i1187[2] )
  i1186.defaultSolverIterations = i1187[3]
  i1186.bounceThreshold = i1187[4]
  i1186.autoSyncTransforms = !!i1187[5]
  i1186.autoSimulation = !!i1187[6]
  var i1189 = i1187[7]
  var i1188 = []
  for(var i = 0; i < i1189.length; i += 1) {
    i1188.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1189[i + 0]) );
  }
  i1186.collisionMatrix = i1188
  return i1186
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1192 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1193 = data
  i1192.enabled = !!i1193[0]
  i1192.layerId = i1193[1]
  i1192.otherLayerId = i1193[2]
  return i1192
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1194 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1195 = data
  request.r(i1195[0], i1195[1], 0, i1194, 'material')
  i1194.gravity = new pc.Vec2( i1195[2], i1195[3] )
  i1194.positionIterations = i1195[4]
  i1194.velocityIterations = i1195[5]
  i1194.velocityThreshold = i1195[6]
  i1194.maxLinearCorrection = i1195[7]
  i1194.maxAngularCorrection = i1195[8]
  i1194.maxTranslationSpeed = i1195[9]
  i1194.maxRotationSpeed = i1195[10]
  i1194.baumgarteScale = i1195[11]
  i1194.baumgarteTOIScale = i1195[12]
  i1194.timeToSleep = i1195[13]
  i1194.linearSleepTolerance = i1195[14]
  i1194.angularSleepTolerance = i1195[15]
  i1194.defaultContactOffset = i1195[16]
  i1194.autoSimulation = !!i1195[17]
  i1194.queriesHitTriggers = !!i1195[18]
  i1194.queriesStartInColliders = !!i1195[19]
  i1194.callbacksOnDisable = !!i1195[20]
  i1194.reuseCollisionCallbacks = !!i1195[21]
  i1194.autoSyncTransforms = !!i1195[22]
  var i1197 = i1195[23]
  var i1196 = []
  for(var i = 0; i < i1197.length; i += 1) {
    i1196.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1197[i + 0]) );
  }
  i1194.collisionMatrix = i1196
  return i1194
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1200 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1201 = data
  i1200.enabled = !!i1201[0]
  i1200.layerId = i1201[1]
  i1200.otherLayerId = i1201[2]
  return i1200
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1202 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1203 = data
  var i1205 = i1203[0]
  var i1204 = []
  for(var i = 0; i < i1205.length; i += 1) {
    i1204.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1205[i + 0]) );
  }
  i1202.qualityLevels = i1204
  var i1207 = i1203[1]
  var i1206 = []
  for(var i = 0; i < i1207.length; i += 1) {
    i1206.push( i1207[i + 0] );
  }
  i1202.names = i1206
  i1202.shadows = i1203[2]
  i1202.anisotropicFiltering = i1203[3]
  i1202.antiAliasing = i1203[4]
  i1202.lodBias = i1203[5]
  i1202.shadowCascades = i1203[6]
  i1202.shadowDistance = i1203[7]
  i1202.shadowmaskMode = i1203[8]
  i1202.shadowProjection = i1203[9]
  i1202.shadowResolution = i1203[10]
  i1202.softParticles = !!i1203[11]
  i1202.softVegetation = !!i1203[12]
  i1202.activeColorSpace = i1203[13]
  i1202.desiredColorSpace = i1203[14]
  i1202.masterTextureLimit = i1203[15]
  i1202.maxQueuedFrames = i1203[16]
  i1202.particleRaycastBudget = i1203[17]
  i1202.pixelLightCount = i1203[18]
  i1202.realtimeReflectionProbes = !!i1203[19]
  i1202.shadowCascade2Split = i1203[20]
  i1202.shadowCascade4Split = new pc.Vec3( i1203[21], i1203[22], i1203[23] )
  i1202.streamingMipmapsActive = !!i1203[24]
  i1202.vSyncCount = i1203[25]
  i1202.asyncUploadBufferSize = i1203[26]
  i1202.asyncUploadTimeSlice = i1203[27]
  i1202.billboardsFaceCameraPosition = !!i1203[28]
  i1202.shadowNearPlaneOffset = i1203[29]
  i1202.streamingMipmapsMemoryBudget = i1203[30]
  i1202.maximumLODLevel = i1203[31]
  i1202.streamingMipmapsAddAllCameras = !!i1203[32]
  i1202.streamingMipmapsMaxLevelReduction = i1203[33]
  i1202.streamingMipmapsRenderersPerFrame = i1203[34]
  i1202.resolutionScalingFixedDPIFactor = i1203[35]
  i1202.streamingMipmapsMaxFileIORequests = i1203[36]
  i1202.currentQualityLevel = i1203[37]
  return i1202
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i1212 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i1213 = data
  i1212.weight = i1213[0]
  i1212.vertices = i1213[1]
  i1212.normals = i1213[2]
  i1212.tangents = i1213[3]
  return i1212
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1214 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1215 = data
  i1214.m_XCoordinate = i1215[0]
  i1214.m_YCoordinate = i1215[1]
  return i1214
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1216 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1217 = data
  i1216.m_XPositionAdjustment = i1217[0]
  i1216.m_YPositionAdjustment = i1217[1]
  return i1216
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1218 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1219 = data
  i1218.xPlacement = i1219[0]
  i1218.yPlacement = i1219[1]
  i1218.xAdvance = i1219[2]
  i1218.yAdvance = i1219[3]
  return i1218
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

Deserializers.requiredComponents = {"45":[46],"47":[46],"48":[46],"49":[46],"50":[46],"51":[46],"52":[53],"54":[2],"55":[56],"57":[56],"58":[56],"59":[56],"60":[56],"61":[56],"62":[63],"64":[63],"65":[63],"66":[63],"67":[63],"68":[63],"69":[63],"70":[63],"71":[63],"72":[63],"73":[63],"74":[63],"75":[63],"76":[2],"77":[78],"79":[80],"81":[80],"5":[4],"28":[22],"30":[4],"82":[83],"84":[4],"85":[17,4],"86":[78],"25":[17,4],"87":[88,78],"89":[78],"90":[78,91],"92":[56],"93":[63],"94":[83],"95":[96],"97":[98],"99":[36],"100":[5],"101":[4],"102":[78,4],"16":[4,17],"103":[4],"104":[17,4],"105":[78],"106":[17,4],"107":[4],"108":[109],"110":[109],"111":[109],"112":[4],"113":[4],"8":[5],"13":[17,4],"114":[4],"7":[5],"115":[4],"116":[4],"32":[4],"117":[4],"118":[4],"119":[4],"120":[4],"21":[4],"121":[4],"122":[17,4],"123":[4],"124":[4],"125":[4],"126":[4],"127":[17,4],"128":[4],"129":[36],"130":[36],"37":[36],"131":[36],"132":[2],"133":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.MonoBehaviour","Playable.GameManager","UnityEngine.AudioClip","UnityEngine.UI.Button","UnityEngine.UI.Image","UnityEngine.GameObject","UnityEngine.ParticleSystem","TMPro.TextMeshProUGUI","UnityEngine.CanvasRenderer","TMPro.TMP_FontAsset","UnityEngine.Material","UnityEngine.Sprite","UnityEngine.UI.Mask","UnityEngine.AudioSource","GameController","Target","Spine.Unity.SkeletonGraphic","Spine.Unity.SkeletonDataAsset","Playable.Window","SpineEventSoundPlayer","Girl","Item","UnityEngine.CanvasGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.ParticleSystemRenderer","UnityEngine.Mesh","Playable.AudioManager","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.Font","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonSubmeshGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonRenderer","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.InputSystem.UI.InputSystemUIInputModule","UnityEngine.InputSystem.UI.TrackedDeviceRaycaster","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "PA_BEQ";

Deserializers.lunaInitializationTime = "08/04/2026 10:21:04";

Deserializers.lunaDaysRunning = "66.0";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "BTNS_V03_NgocBTU_HuyNQ";

Deserializers.lunaAppID = "43267";

Deserializers.projectId = "2908ef2555f4afa4ab6241b85cbb2f84";

Deserializers.packagesInfo = "com.unity.inputsystem: 1.14.2\ncom.unity.timeline: 1.8.13\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "False";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1855";

Deserializers.runtimeAnalysisExcludedMethodsCount = "5206";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, physics2d, prefabs, mecanim-wasm";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.DefaultCompany.PA-BEQ";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "98548104-30e8-4207-8fe6-5cdf1576e5a4";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEditor","Recorder","RecorderWindow","RuntimeInit"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["DG","Tweening","DOTween","RuntimeOnLoad"],["Unity","VisualScripting","GraphReference","ResetStaticsOnLoad"],["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["Unity","VisualScripting","Dependencies","NCalc","Expression","ResetStaticsOnLoad"],["Unity","VisualScripting","Flow","ResetStaticsOnLoad"],["Unity","VisualScripting","GraphInstances","ResetStaticsOnLoad"],["Unity","VisualScripting","RuntimeCodebase","ResetStaticsOnLoad"],["Unity","VisualScripting","EventBus","ResetStaticsOnLoad"],["Unity","VisualScripting","FullSerializer","fsMetaType","ResetStaticsOnLoad"],["Unity","VisualScripting","Ensure","ResetStaticsOnLoad"],["Unity","VisualScripting","UnityThread","ResetStaticsOnLoad"],["Unity","VisualScripting","Recursion","ResetStaticsOnLoad"],["Unity","VisualScripting","FullSerializer","fsSerializer","ResetStaticsOnLoad"],["Unity","VisualScripting","SavedVariables","ResetStaticsOnLoad"],["Unity","VisualScripting","FullSerializer","fsResult","ResetStaticsOnLoad"],["Unity","VisualScripting","ApplicationVariables","ResetStaticsOnLoad"],["Unity","VisualScripting","MessageListener","ResetStaticsOnLoad"],["Unity","VisualScripting","Serialization","ResetStaticsOnLoad"],["Unity","VisualScripting","FullSerializer","fsAotCompilationManager","ResetStaticsOnLoad"],["Unity","VisualScripting","FullSerializer","fsGlobalConfig","ResetStaticsOnLoad"],["Unity","VisualScripting","ReferenceCollector","ResetStaticsOnLoad"],["Unity","VisualScripting","OptimizedReflection","ResetStaticsOnLoad"],["Unity","VisualScripting","EditorTimeBinding","ResetStaticsOnLoad"],["Unity","VisualScripting","ProfilingUtility","ResetStaticsOnLoad"],["Unity","VisualScripting","FullSerializer","Internal","fsPortableReflection","ResetStaticsOnLoad"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"],["UnityEngine","InputSystem","Plugins","InputForUI","InputSystemProvider","Bootstrap"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"],["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

