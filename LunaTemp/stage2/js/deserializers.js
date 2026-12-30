var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i2730 = root || request.c( 'UnityEngine.JointSpring' )
  var i2731 = data
  i2730.spring = i2731[0]
  i2730.damper = i2731[1]
  i2730.targetPosition = i2731[2]
  return i2730
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i2732 = root || request.c( 'UnityEngine.JointMotor' )
  var i2733 = data
  i2732.m_TargetVelocity = i2733[0]
  i2732.m_Force = i2733[1]
  i2732.m_FreeSpin = i2733[2]
  return i2732
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i2734 = root || request.c( 'UnityEngine.JointLimits' )
  var i2735 = data
  i2734.m_Min = i2735[0]
  i2734.m_Max = i2735[1]
  i2734.m_Bounciness = i2735[2]
  i2734.m_BounceMinVelocity = i2735[3]
  i2734.m_ContactDistance = i2735[4]
  i2734.minBounce = i2735[5]
  i2734.maxBounce = i2735[6]
  return i2734
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i2736 = root || request.c( 'UnityEngine.JointDrive' )
  var i2737 = data
  i2736.m_PositionSpring = i2737[0]
  i2736.m_PositionDamper = i2737[1]
  i2736.m_MaximumForce = i2737[2]
  i2736.m_UseAcceleration = i2737[3]
  return i2736
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i2738 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i2739 = data
  i2738.m_Spring = i2739[0]
  i2738.m_Damper = i2739[1]
  return i2738
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i2740 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i2741 = data
  i2740.m_Limit = i2741[0]
  i2740.m_Bounciness = i2741[1]
  i2740.m_ContactDistance = i2741[2]
  return i2740
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i2742 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i2743 = data
  i2742.m_ExtremumSlip = i2743[0]
  i2742.m_ExtremumValue = i2743[1]
  i2742.m_AsymptoteSlip = i2743[2]
  i2742.m_AsymptoteValue = i2743[3]
  i2742.m_Stiffness = i2743[4]
  return i2742
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i2744 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i2745 = data
  i2744.m_LowerAngle = i2745[0]
  i2744.m_UpperAngle = i2745[1]
  return i2744
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i2746 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i2747 = data
  i2746.m_MotorSpeed = i2747[0]
  i2746.m_MaximumMotorTorque = i2747[1]
  return i2746
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i2748 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i2749 = data
  i2748.m_DampingRatio = i2749[0]
  i2748.m_Frequency = i2749[1]
  i2748.m_Angle = i2749[2]
  return i2748
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i2750 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i2751 = data
  i2750.m_LowerTranslation = i2751[0]
  i2750.m_UpperTranslation = i2751[1]
  return i2750
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i2752 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i2753 = data
  i2752.name = i2753[0]
  i2752.width = i2753[1]
  i2752.height = i2753[2]
  i2752.mipmapCount = i2753[3]
  i2752.anisoLevel = i2753[4]
  i2752.filterMode = i2753[5]
  i2752.hdr = !!i2753[6]
  i2752.format = i2753[7]
  i2752.wrapMode = i2753[8]
  i2752.alphaIsTransparency = !!i2753[9]
  i2752.alphaSource = i2753[10]
  i2752.graphicsFormat = i2753[11]
  i2752.sRGBTexture = !!i2753[12]
  i2752.desiredColorSpace = i2753[13]
  i2752.wrapU = i2753[14]
  i2752.wrapV = i2753[15]
  return i2752
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i2754 = root || new pc.UnityMaterial()
  var i2755 = data
  i2754.name = i2755[0]
  request.r(i2755[1], i2755[2], 0, i2754, 'shader')
  i2754.renderQueue = i2755[3]
  i2754.enableInstancing = !!i2755[4]
  var i2757 = i2755[5]
  var i2756 = []
  for(var i = 0; i < i2757.length; i += 1) {
    i2756.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i2757[i + 0]) );
  }
  i2754.floatParameters = i2756
  var i2759 = i2755[6]
  var i2758 = []
  for(var i = 0; i < i2759.length; i += 1) {
    i2758.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i2759[i + 0]) );
  }
  i2754.colorParameters = i2758
  var i2761 = i2755[7]
  var i2760 = []
  for(var i = 0; i < i2761.length; i += 1) {
    i2760.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i2761[i + 0]) );
  }
  i2754.vectorParameters = i2760
  var i2763 = i2755[8]
  var i2762 = []
  for(var i = 0; i < i2763.length; i += 1) {
    i2762.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i2763[i + 0]) );
  }
  i2754.textureParameters = i2762
  var i2765 = i2755[9]
  var i2764 = []
  for(var i = 0; i < i2765.length; i += 1) {
    i2764.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i2765[i + 0]) );
  }
  i2754.materialFlags = i2764
  return i2754
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i2768 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i2769 = data
  i2768.name = i2769[0]
  i2768.value = i2769[1]
  return i2768
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i2772 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i2773 = data
  i2772.name = i2773[0]
  i2772.value = new pc.Color(i2773[1], i2773[2], i2773[3], i2773[4])
  return i2772
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i2776 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i2777 = data
  i2776.name = i2777[0]
  i2776.value = new pc.Vec4( i2777[1], i2777[2], i2777[3], i2777[4] )
  return i2776
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i2780 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i2781 = data
  i2780.name = i2781[0]
  request.r(i2781[1], i2781[2], 0, i2780, 'value')
  return i2780
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i2784 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i2785 = data
  i2784.name = i2785[0]
  i2784.enabled = !!i2785[1]
  return i2784
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i2786 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i2787 = data
  i2786.name = i2787[0]
  i2786.index = i2787[1]
  i2786.startup = !!i2787[2]
  return i2786
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i2788 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i2789 = data
  i2788.aspect = i2789[0]
  i2788.orthographic = !!i2789[1]
  i2788.orthographicSize = i2789[2]
  i2788.backgroundColor = new pc.Color(i2789[3], i2789[4], i2789[5], i2789[6])
  i2788.nearClipPlane = i2789[7]
  i2788.farClipPlane = i2789[8]
  i2788.fieldOfView = i2789[9]
  i2788.depth = i2789[10]
  i2788.clearFlags = i2789[11]
  i2788.cullingMask = i2789[12]
  i2788.rect = i2789[13]
  request.r(i2789[14], i2789[15], 0, i2788, 'targetTexture')
  i2788.usePhysicalProperties = !!i2789[16]
  i2788.focalLength = i2789[17]
  i2788.sensorSize = new pc.Vec2( i2789[18], i2789[19] )
  i2788.lensShift = new pc.Vec2( i2789[20], i2789[21] )
  i2788.gateFit = i2789[22]
  i2788.commandBufferCount = i2789[23]
  i2788.cameraType = i2789[24]
  i2788.enabled = !!i2789[25]
  return i2788
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i2790 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i2791 = data
  i2790.name = i2791[0]
  i2790.tagId = i2791[1]
  i2790.enabled = !!i2791[2]
  i2790.isStatic = !!i2791[3]
  i2790.layer = i2791[4]
  return i2790
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i2792 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i2793 = data
  request.r(i2793[0], i2793[1], 0, i2792, 'm_FirstSelected')
  i2792.m_sendNavigationEvents = !!i2793[2]
  i2792.m_DragThreshold = i2793[3]
  return i2792
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i2794 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i2795 = data
  i2794.m_HorizontalAxis = i2795[0]
  i2794.m_VerticalAxis = i2795[1]
  i2794.m_SubmitButton = i2795[2]
  i2794.m_CancelButton = i2795[3]
  i2794.m_InputActionsPerSecond = i2795[4]
  i2794.m_RepeatDelay = i2795[5]
  i2794.m_ForceModuleActive = !!i2795[6]
  i2794.m_SendPointerHoverToParent = !!i2795[7]
  return i2794
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i2796 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i2797 = data
  i2796.pivot = new pc.Vec2( i2797[0], i2797[1] )
  i2796.anchorMin = new pc.Vec2( i2797[2], i2797[3] )
  i2796.anchorMax = new pc.Vec2( i2797[4], i2797[5] )
  i2796.sizeDelta = new pc.Vec2( i2797[6], i2797[7] )
  i2796.anchoredPosition3D = new pc.Vec3( i2797[8], i2797[9], i2797[10] )
  i2796.rotation = new pc.Quat(i2797[11], i2797[12], i2797[13], i2797[14])
  i2796.scale = new pc.Vec3( i2797[15], i2797[16], i2797[17] )
  return i2796
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i2798 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i2799 = data
  i2798.planeDistance = i2799[0]
  i2798.referencePixelsPerUnit = i2799[1]
  i2798.isFallbackOverlay = !!i2799[2]
  i2798.renderMode = i2799[3]
  i2798.renderOrder = i2799[4]
  i2798.sortingLayerName = i2799[5]
  i2798.sortingOrder = i2799[6]
  i2798.scaleFactor = i2799[7]
  request.r(i2799[8], i2799[9], 0, i2798, 'worldCamera')
  i2798.overrideSorting = !!i2799[10]
  i2798.pixelPerfect = !!i2799[11]
  i2798.targetDisplay = i2799[12]
  i2798.overridePixelPerfect = !!i2799[13]
  i2798.enabled = !!i2799[14]
  return i2798
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i2800 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i2801 = data
  i2800.m_UiScaleMode = i2801[0]
  i2800.m_ReferencePixelsPerUnit = i2801[1]
  i2800.m_ScaleFactor = i2801[2]
  i2800.m_ReferenceResolution = new pc.Vec2( i2801[3], i2801[4] )
  i2800.m_ScreenMatchMode = i2801[5]
  i2800.m_MatchWidthOrHeight = i2801[6]
  i2800.m_PhysicalUnit = i2801[7]
  i2800.m_FallbackScreenDPI = i2801[8]
  i2800.m_DefaultSpriteDPI = i2801[9]
  i2800.m_DynamicPixelsPerUnit = i2801[10]
  i2800.m_PresetInfoIsWorld = !!i2801[11]
  return i2800
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i2802 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i2803 = data
  i2802.m_IgnoreReversedGraphics = !!i2803[0]
  i2802.m_BlockingObjects = i2803[1]
  i2802.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i2803[2] )
  return i2802
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i2804 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i2805 = data
  i2804.cullTransparentMesh = !!i2805[0]
  return i2804
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i2806 = root || request.c( 'UnityEngine.UI.Image' )
  var i2807 = data
  request.r(i2807[0], i2807[1], 0, i2806, 'm_Sprite')
  i2806.m_Type = i2807[2]
  i2806.m_PreserveAspect = !!i2807[3]
  i2806.m_FillCenter = !!i2807[4]
  i2806.m_FillMethod = i2807[5]
  i2806.m_FillAmount = i2807[6]
  i2806.m_FillClockwise = !!i2807[7]
  i2806.m_FillOrigin = i2807[8]
  i2806.m_UseSpriteMesh = !!i2807[9]
  i2806.m_PixelsPerUnitMultiplier = i2807[10]
  request.r(i2807[11], i2807[12], 0, i2806, 'm_Material')
  i2806.m_Maskable = !!i2807[13]
  i2806.m_Color = new pc.Color(i2807[14], i2807[15], i2807[16], i2807[17])
  i2806.m_RaycastTarget = !!i2807[18]
  i2806.m_RaycastPadding = new pc.Vec4( i2807[19], i2807[20], i2807[21], i2807[22] )
  return i2806
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i2808 = root || request.c( 'UnityEngine.UI.Text' )
  var i2809 = data
  i2808.m_FontData = request.d('UnityEngine.UI.FontData', i2809[0], i2808.m_FontData)
  i2808.m_Text = i2809[1]
  request.r(i2809[2], i2809[3], 0, i2808, 'm_Material')
  i2808.m_Maskable = !!i2809[4]
  i2808.m_Color = new pc.Color(i2809[5], i2809[6], i2809[7], i2809[8])
  i2808.m_RaycastTarget = !!i2809[9]
  i2808.m_RaycastPadding = new pc.Vec4( i2809[10], i2809[11], i2809[12], i2809[13] )
  return i2808
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i2810 = root || request.c( 'UnityEngine.UI.FontData' )
  var i2811 = data
  request.r(i2811[0], i2811[1], 0, i2810, 'm_Font')
  i2810.m_FontSize = i2811[2]
  i2810.m_FontStyle = i2811[3]
  i2810.m_BestFit = !!i2811[4]
  i2810.m_MinSize = i2811[5]
  i2810.m_MaxSize = i2811[6]
  i2810.m_Alignment = i2811[7]
  i2810.m_AlignByGeometry = !!i2811[8]
  i2810.m_RichText = !!i2811[9]
  i2810.m_HorizontalOverflow = i2811[10]
  i2810.m_VerticalOverflow = i2811[11]
  i2810.m_LineSpacing = i2811[12]
  return i2810
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i2812 = root || request.c( 'UnityEngine.UI.Slider' )
  var i2813 = data
  request.r(i2813[0], i2813[1], 0, i2812, 'm_FillRect')
  request.r(i2813[2], i2813[3], 0, i2812, 'm_HandleRect')
  i2812.m_Direction = i2813[4]
  i2812.m_MinValue = i2813[5]
  i2812.m_MaxValue = i2813[6]
  i2812.m_WholeNumbers = !!i2813[7]
  i2812.m_Value = i2813[8]
  i2812.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i2813[9], i2812.m_OnValueChanged)
  i2812.m_Navigation = request.d('UnityEngine.UI.Navigation', i2813[10], i2812.m_Navigation)
  i2812.m_Transition = i2813[11]
  i2812.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2813[12], i2812.m_Colors)
  i2812.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2813[13], i2812.m_SpriteState)
  i2812.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2813[14], i2812.m_AnimationTriggers)
  i2812.m_Interactable = !!i2813[15]
  request.r(i2813[16], i2813[17], 0, i2812, 'm_TargetGraphic')
  return i2812
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i2814 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i2815 = data
  i2814.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2815[0], i2814.m_PersistentCalls)
  return i2814
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i2816 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i2817 = data
  var i2819 = i2817[0]
  var i2818 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i2819.length; i += 1) {
    i2818.add(request.d('UnityEngine.Events.PersistentCall', i2819[i + 0]));
  }
  i2816.m_Calls = i2818
  return i2816
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i2822 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i2823 = data
  request.r(i2823[0], i2823[1], 0, i2822, 'm_Target')
  i2822.m_TargetAssemblyTypeName = i2823[2]
  i2822.m_MethodName = i2823[3]
  i2822.m_Mode = i2823[4]
  i2822.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i2823[5], i2822.m_Arguments)
  i2822.m_CallState = i2823[6]
  return i2822
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i2824 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i2825 = data
  i2824.m_Mode = i2825[0]
  i2824.m_WrapAround = !!i2825[1]
  request.r(i2825[2], i2825[3], 0, i2824, 'm_SelectOnUp')
  request.r(i2825[4], i2825[5], 0, i2824, 'm_SelectOnDown')
  request.r(i2825[6], i2825[7], 0, i2824, 'm_SelectOnLeft')
  request.r(i2825[8], i2825[9], 0, i2824, 'm_SelectOnRight')
  return i2824
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i2826 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i2827 = data
  i2826.m_NormalColor = new pc.Color(i2827[0], i2827[1], i2827[2], i2827[3])
  i2826.m_HighlightedColor = new pc.Color(i2827[4], i2827[5], i2827[6], i2827[7])
  i2826.m_PressedColor = new pc.Color(i2827[8], i2827[9], i2827[10], i2827[11])
  i2826.m_SelectedColor = new pc.Color(i2827[12], i2827[13], i2827[14], i2827[15])
  i2826.m_DisabledColor = new pc.Color(i2827[16], i2827[17], i2827[18], i2827[19])
  i2826.m_ColorMultiplier = i2827[20]
  i2826.m_FadeDuration = i2827[21]
  return i2826
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i2828 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i2829 = data
  request.r(i2829[0], i2829[1], 0, i2828, 'm_HighlightedSprite')
  request.r(i2829[2], i2829[3], 0, i2828, 'm_PressedSprite')
  request.r(i2829[4], i2829[5], 0, i2828, 'm_SelectedSprite')
  request.r(i2829[6], i2829[7], 0, i2828, 'm_DisabledSprite')
  return i2828
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i2830 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i2831 = data
  i2830.m_NormalTrigger = i2831[0]
  i2830.m_HighlightedTrigger = i2831[1]
  i2830.m_PressedTrigger = i2831[2]
  i2830.m_SelectedTrigger = i2831[3]
  i2830.m_DisabledTrigger = i2831[4]
  return i2830
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i2832 = root || request.c( 'UnityEngine.UI.Mask' )
  var i2833 = data
  i2832.m_ShowMaskGraphic = !!i2833[0]
  return i2832
}

Deserializers["StallGameController"] = function (request, data, root) {
  var i2834 = root || request.c( 'StallGameController' )
  var i2835 = data
  i2834.StepsBeforeLeave = i2835[0]
  i2834.LeaveDelay = i2835[1]
  request.r(i2835[2], i2835[3], 0, i2834, 'PakornPivot')
  request.r(i2835[4], i2835[5], 0, i2834, 'Pakorn')
  i2834.LeaveTo = new pc.Vec2( i2835[6], i2835[7] )
  i2834.LeaveTime = i2835[8]
  request.r(i2835[9], i2835[10], 0, i2834, 'Window')
  i2834.PeekDelay = i2835[11]
  i2834.PeekTime = i2835[12]
  request.r(i2835[13], i2835[14], 0, i2834, 'Workwear')
  request.r(i2835[15], i2835[16], 0, i2834, 'LevelRoot')
  request.r(i2835[17], i2835[18], 0, i2834, 'DragLayer')
  var i2837 = i2835[19]
  var i2836 = new (System.Collections.Generic.List$1(Bridge.ns('DriveStep')))
  for(var i = 0; i < i2837.length; i += 1) {
    i2836.add(request.d('DriveStep', i2837[i + 0]));
  }
  i2834.Steps = i2836
  i2834.ReturnTime = i2835[20]
  i2834.BaseSkin = i2835[21]
  i2834.StrictOrder = !!i2835[22]
  var i2839 = i2835[23]
  var i2838 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i2839.length; i += 2) {
  request.r(i2839[i + 0], i2839[i + 1], 1, i2838, '')
  }
  i2834.DragPool = i2838
  request.r(i2835[24], i2835[25], 0, i2834, 'CurrentStepText')
  request.r(i2835[26], i2835[27], 0, i2834, 'MaxStepText')
  request.r(i2835[28], i2835[29], 0, i2834, 'Slider')
  i2834.FillSliderByProgress = !!i2835[30]
  request.r(i2835[31], i2835[32], 0, i2834, 'WinFrame')
  request.r(i2835[33], i2835[34], 0, i2834, 'FailFrame')
  i2834.WinDelay = i2835[35]
  i2834.FailDelay = i2835[36]
  request.r(i2835[37], i2835[38], 0, i2834, 'HintButton')
  request.r(i2835[39], i2835[40], 0, i2834, 'HintCountText')
  i2834.HintCount = i2835[41]
  request.r(i2835[42], i2835[43], 0, i2834, 'Hand')
  i2834.TutorialStepIndex = i2835[44]
  i2834.DragCountTime = i2835[45]
  i2834.IdleHintDelay = i2835[46]
  request.r(i2835[47], i2835[48], 0, i2834, 'DefaultPickupSfx')
  i2834.ComicBlockTime = i2835[49]
  i2834.ComicChatDelays = i2835[50]
  i2834.ComicBgFade = i2835[51]
  i2834.ComicChatPop = i2835[52]
  i2834.ComicEndDelay = i2835[53]
  i2834.WinNoComicTime = i2835[54]
  return i2834
}

Deserializers["DriveStep"] = function (request, data, root) {
  var i2842 = root || request.c( 'DriveStep' )
  var i2843 = data
  i2842.Name = i2843[0]
  i2842.IsTap = !!i2843[1]
  request.r(i2843[2], i2843[3], 0, i2842, 'Drag')
  request.r(i2843[4], i2843[5], 0, i2842, 'Target')
  i2842.LockTime = i2843[6]
  var i2845 = i2843[7]
  var i2844 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i2845.length; i += 2) {
  request.r(i2845[i + 0], i2845[i + 1], 1, i2844, '')
  }
  i2842.ShowWhileDragging = i2844
  var i2847 = i2843[8]
  var i2846 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i2847.length; i += 2) {
  request.r(i2847[i + 0], i2847[i + 1], 1, i2846, '')
  }
  i2842.HideWhileDragging = i2846
  request.r(i2843[9], i2843[10], 0, i2842, 'PickupSkeleton')
  i2842.PickupAnim = i2843[11]
  i2842.RestoreAnim = i2843[12]
  i2842.PickupSkin = i2843[13]
  i2842.RestoreSkin = i2843[14]
  var i2849 = i2843[15]
  var i2848 = new (System.Collections.Generic.List$1(Bridge.ns('DriveToggle')))
  for(var i = 0; i < i2849.length; i += 1) {
    i2848.add(request.d('DriveToggle', i2849[i + 0]));
  }
  i2842.Toggles = i2848
  var i2851 = i2843[16]
  var i2850 = new (System.Collections.Generic.List$1(Bridge.ns('DriveAnim')))
  for(var i = 0; i < i2851.length; i += 1) {
    i2850.add(request.d('DriveAnim', i2851[i + 0]));
  }
  i2842.Anims = i2850
  var i2853 = i2843[17]
  var i2852 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSkinPart')))
  for(var i = 0; i < i2853.length; i += 1) {
    i2852.add(request.d('DriveSkinPart', i2853[i + 0]));
  }
  i2842.SkinParts = i2852
  var i2855 = i2843[18]
  var i2854 = new (System.Collections.Generic.List$1(Bridge.ns('DriveFade')))
  for(var i = 0; i < i2855.length; i += 1) {
    i2854.add(request.d('DriveFade', i2855[i + 0]));
  }
  i2842.Fades = i2854
  var i2857 = i2843[19]
  var i2856 = new (System.Collections.Generic.List$1(Bridge.ns('DriveMove')))
  for(var i = 0; i < i2857.length; i += 1) {
    i2856.add(request.d('DriveMove', i2857[i + 0]));
  }
  i2842.Moves = i2856
  var i2859 = i2843[20]
  var i2858 = new (System.Collections.Generic.List$1(Bridge.ns('DriveScale')))
  for(var i = 0; i < i2859.length; i += 1) {
    i2858.add(request.d('DriveScale', i2859[i + 0]));
  }
  i2842.Scales = i2858
  var i2861 = i2843[21]
  var i2860 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSfx')))
  for(var i = 0; i < i2861.length; i += 1) {
    i2860.add(request.d('DriveSfx', i2861[i + 0]));
  }
  i2842.Sfx = i2860
  return i2842
}

Deserializers["DriveToggle"] = function (request, data, root) {
  var i2866 = root || request.c( 'DriveToggle' )
  var i2867 = data
  request.r(i2867[0], i2867[1], 0, i2866, 'Target')
  i2866.On = !!i2867[2]
  i2866.Delay = i2867[3]
  return i2866
}

Deserializers["DriveAnim"] = function (request, data, root) {
  var i2870 = root || request.c( 'DriveAnim' )
  var i2871 = data
  request.r(i2871[0], i2871[1], 0, i2870, 'Skeleton')
  i2870.Delay = i2871[2]
  i2870.Anim = i2871[3]
  i2870.Time = i2871[4]
  i2870.Then = i2871[5]
  i2870.ThenTime = i2871[6]
  i2870.Next = i2871[7]
  i2870.Once = !!i2871[8]
  return i2870
}

Deserializers["DriveSkinPart"] = function (request, data, root) {
  var i2874 = root || request.c( 'DriveSkinPart' )
  var i2875 = data
  request.r(i2875[0], i2875[1], 0, i2874, 'Skeleton')
  i2874.Part = i2875[2]
  i2874.Wear = !!i2875[3]
  i2874.Delay = i2875[4]
  return i2874
}

Deserializers["DriveFade"] = function (request, data, root) {
  var i2878 = root || request.c( 'DriveFade' )
  var i2879 = data
  request.r(i2879[0], i2879[1], 0, i2878, 'Target')
  i2878.Delay = i2879[2]
  i2878.Duration = i2879[3]
  i2878.To = i2879[4]
  return i2878
}

Deserializers["DriveMove"] = function (request, data, root) {
  var i2882 = root || request.c( 'DriveMove' )
  var i2883 = data
  request.r(i2883[0], i2883[1], 0, i2882, 'Target')
  i2882.Delay = i2883[2]
  i2882.To = new pc.Vec2( i2883[3], i2883[4] )
  i2882.Duration = i2883[5]
  i2882.Ease = i2883[6]
  return i2882
}

Deserializers["DriveScale"] = function (request, data, root) {
  var i2886 = root || request.c( 'DriveScale' )
  var i2887 = data
  request.r(i2887[0], i2887[1], 0, i2886, 'Target')
  i2886.Delay = i2887[2]
  i2886.To = new pc.Vec3( i2887[3], i2887[4], i2887[5] )
  i2886.Duration = i2887[6]
  i2886.Ease = i2887[7]
  return i2886
}

Deserializers["DriveSfx"] = function (request, data, root) {
  var i2890 = root || request.c( 'DriveSfx' )
  var i2891 = data
  request.r(i2891[0], i2891[1], 0, i2890, 'Clip')
  i2890.Delay = i2891[2]
  return i2890
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i2894 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i2895 = data
  request.r(i2895[0], i2895[1], 0, i2894, 'skeletonDataAsset')
  request.r(i2895[2], i2895[3], 0, i2894, 'additiveMaterial')
  request.r(i2895[4], i2895[5], 0, i2894, 'multiplyMaterial')
  request.r(i2895[6], i2895[7], 0, i2894, 'screenMaterial')
  i2894.forceAdditiveMaterial = !!i2895[8]
  i2894.initialSkinName = i2895[9]
  i2894.initialFlipX = !!i2895[10]
  i2894.initialFlipY = !!i2895[11]
  i2894.startingAnimation = i2895[12]
  i2894.startingLoop = !!i2895[13]
  i2894.timeScale = i2895[14]
  i2894.freeze = !!i2895[15]
  i2894.layoutScaleMode = i2895[16]
  i2894.updateWhenInvisible = i2895[17]
  i2894.allowMultipleCanvasRenderers = !!i2895[18]
  var i2897 = i2895[19]
  var i2896 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i2897.length; i += 2) {
  request.r(i2897[i + 0], i2897[i + 1], 1, i2896, '')
  }
  i2894.canvasRenderers = i2896
  i2894.enableSeparatorSlots = !!i2895[20]
  i2894.updateSeparatorPartLocation = !!i2895[21]
  i2894.updateSeparatorPartScale = !!i2895[22]
  i2894.disableMeshAssignmentOnOverride = !!i2895[23]
  i2894.m_SkeletonColor = new pc.Color(i2895[24], i2895[25], i2895[26], i2895[27])
  i2894.referenceSize = new pc.Vec2( i2895[28], i2895[29] )
  i2894.pivotOffset = new pc.Vec2( i2895[30], i2895[31] )
  i2894.referenceScale = i2895[32]
  i2894.layoutScale = i2895[33]
  i2894.rectTransformSize = new pc.Vec2( i2895[34], i2895[35] )
  i2894.editReferenceRect = !!i2895[36]
  var i2899 = i2895[37]
  var i2898 = []
  for(var i = 0; i < i2899.length; i += 1) {
    i2898.push( i2899[i + 0] );
  }
  i2894.separatorSlotNames = i2898
  var i2901 = i2895[38]
  var i2900 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i2901.length; i += 2) {
  request.r(i2901[i + 0], i2901[i + 1], 1, i2900, '')
  }
  i2894.separatorParts = i2900
  i2894.physicsPositionInheritanceFactor = new pc.Vec2( i2895[39], i2895[40] )
  i2894.physicsRotationInheritanceFactor = i2895[41]
  request.r(i2895[42], i2895[43], 0, i2894, 'physicsMovementRelativeTo')
  i2894.meshGenerator = request.d('Spine.Unity.MeshGenerator', i2895[44], i2894.meshGenerator)
  i2894.updateTiming = i2895[45]
  i2894.unscaledTime = !!i2895[46]
  request.r(i2895[47], i2895[48], 0, i2894, 'm_Material')
  i2894.m_Maskable = !!i2895[49]
  i2894.m_Color = new pc.Color(i2895[50], i2895[51], i2895[52], i2895[53])
  i2894.m_RaycastTarget = !!i2895[54]
  i2894.m_RaycastPadding = new pc.Vec4( i2895[55], i2895[56], i2895[57], i2895[58] )
  return i2894
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i2908 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i2909 = data
  i2908.settings = request.d('Spine.Unity.MeshGenerator+Settings', i2909[0], i2908.settings)
  return i2908
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i2910 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i2911 = data
  i2910.useClipping = !!i2911[0]
  i2910.zSpacing = i2911[1]
  i2910.tintBlack = !!i2911[2]
  i2910.canvasGroupCompatible = !!i2911[3]
  i2910.pmaVertexColors = !!i2911[4]
  i2910.addNormals = !!i2911[5]
  i2910.calculateTangents = !!i2911[6]
  i2910.immutableTriangles = !!i2911[7]
  return i2910
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i2912 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i2913 = data
  i2912.m_Alpha = i2913[0]
  i2912.m_Interactable = !!i2913[1]
  i2912.m_BlocksRaycasts = !!i2913[2]
  i2912.m_IgnoreParentGroups = !!i2913[3]
  i2912.enabled = !!i2913[4]
  return i2912
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i2914 = root || request.c( 'UnityEngine.UI.Button' )
  var i2915 = data
  i2914.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i2915[0], i2914.m_OnClick)
  i2914.m_Navigation = request.d('UnityEngine.UI.Navigation', i2915[1], i2914.m_Navigation)
  i2914.m_Transition = i2915[2]
  i2914.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2915[3], i2914.m_Colors)
  i2914.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2915[4], i2914.m_SpriteState)
  i2914.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2915[5], i2914.m_AnimationTriggers)
  i2914.m_Interactable = !!i2915[6]
  request.r(i2915[7], i2915[8], 0, i2914, 'm_TargetGraphic')
  return i2914
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i2916 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i2917 = data
  i2916.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2917[0], i2916.m_PersistentCalls)
  return i2916
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i2918 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i2919 = data
  i2918.targetIsSelf = !!i2919[0]
  request.r(i2919[1], i2919[2], 0, i2918, 'targetGO')
  i2918.tweenTargetIsTargetGO = !!i2919[3]
  i2918.delay = i2919[4]
  i2918.duration = i2919[5]
  i2918.easeType = i2919[6]
  i2918.easeCurve = new pc.AnimationCurve( { keys_flow: i2919[7] } )
  i2918.loopType = i2919[8]
  i2918.loops = i2919[9]
  i2918.id = i2919[10]
  i2918.isRelative = !!i2919[11]
  i2918.isFrom = !!i2919[12]
  i2918.isIndependentUpdate = !!i2919[13]
  i2918.autoKill = !!i2919[14]
  i2918.autoGenerate = !!i2919[15]
  i2918.isActive = !!i2919[16]
  i2918.isValid = !!i2919[17]
  request.r(i2919[18], i2919[19], 0, i2918, 'target')
  i2918.animationType = i2919[20]
  i2918.targetType = i2919[21]
  i2918.forcedTargetType = i2919[22]
  i2918.autoPlay = !!i2919[23]
  i2918.useTargetAsV3 = !!i2919[24]
  i2918.endValueFloat = i2919[25]
  i2918.endValueV3 = new pc.Vec3( i2919[26], i2919[27], i2919[28] )
  i2918.endValueV2 = new pc.Vec2( i2919[29], i2919[30] )
  i2918.endValueColor = new pc.Color(i2919[31], i2919[32], i2919[33], i2919[34])
  i2918.endValueString = i2919[35]
  i2918.endValueRect = UnityEngine.Rect.MinMaxRect(i2919[36], i2919[37], i2919[38], i2919[39])
  request.r(i2919[40], i2919[41], 0, i2918, 'endValueTransform')
  i2918.optionalBool0 = !!i2919[42]
  i2918.optionalBool1 = !!i2919[43]
  i2918.optionalFloat0 = i2919[44]
  i2918.optionalInt0 = i2919[45]
  i2918.optionalRotationMode = i2919[46]
  i2918.optionalScrambleMode = i2919[47]
  i2918.optionalShakeRandomnessMode = i2919[48]
  i2918.optionalString = i2919[49]
  i2918.updateType = i2919[50]
  i2918.isSpeedBased = !!i2919[51]
  i2918.hasOnStart = !!i2919[52]
  i2918.hasOnPlay = !!i2919[53]
  i2918.hasOnUpdate = !!i2919[54]
  i2918.hasOnStepComplete = !!i2919[55]
  i2918.hasOnComplete = !!i2919[56]
  i2918.hasOnTweenCreated = !!i2919[57]
  i2918.hasOnRewind = !!i2919[58]
  i2918.onStart = request.d('UnityEngine.Events.UnityEvent', i2919[59], i2918.onStart)
  i2918.onPlay = request.d('UnityEngine.Events.UnityEvent', i2919[60], i2918.onPlay)
  i2918.onUpdate = request.d('UnityEngine.Events.UnityEvent', i2919[61], i2918.onUpdate)
  i2918.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i2919[62], i2918.onStepComplete)
  i2918.onComplete = request.d('UnityEngine.Events.UnityEvent', i2919[63], i2918.onComplete)
  i2918.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i2919[64], i2918.onTweenCreated)
  i2918.onRewind = request.d('UnityEngine.Events.UnityEvent', i2919[65], i2918.onRewind)
  return i2918
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i2920 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i2921 = data
  i2920.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2921[0], i2920.m_PersistentCalls)
  return i2920
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i2922 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i2923 = data
  request.r(i2923[0], i2923[1], 0, i2922, 'clip')
  request.r(i2923[2], i2923[3], 0, i2922, 'outputAudioMixerGroup')
  i2922.playOnAwake = !!i2923[4]
  i2922.loop = !!i2923[5]
  i2922.time = i2923[6]
  i2922.volume = i2923[7]
  i2922.pitch = i2923[8]
  i2922.enabled = !!i2923[9]
  return i2922
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i2924 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i2925 = data
  request.r(i2925[0], i2925[1], 0, i2924, 'm_ObjectArgument')
  i2924.m_ObjectArgumentAssemblyTypeName = i2925[2]
  i2924.m_IntArgument = i2925[3]
  i2924.m_FloatArgument = i2925[4]
  i2924.m_StringArgument = i2925[5]
  i2924.m_BoolArgument = !!i2925[6]
  return i2924
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i2926 = root || request.c( 'LayoutController' )
  var i2927 = data
  request.r(i2927[0], i2927[1], 0, i2926, 'CTA')
  i2926.hide = !!i2927[2]
  return i2926
}

Deserializers["AudioController"] = function (request, data, root) {
  var i2928 = root || request.c( 'AudioController' )
  var i2929 = data
  request.r(i2929[0], i2929[1], 0, i2928, 'BGM')
  request.r(i2929[2], i2929[3], 0, i2928, 'musicSource')
  request.r(i2929[4], i2929[5], 0, i2928, 'SFXPool')
  return i2928
}

Deserializers["LunaController"] = function (request, data, root) {
  var i2930 = root || request.c( 'LunaController' )
  var i2931 = data
  i2930.TimePlay = i2931[0]
  i2930.CountPlay = i2931[1]
  i2930.DragCountTime = i2931[2]
  i2930.AppLovin = !!i2931[3]
  i2930.IdleHintDelay = i2931[4]
  i2930.LevelTextValue = i2931[5]
  i2930.TitleTextValue = i2931[6]
  i2930.BGColor = new pc.Color(i2931[7], i2931[8], i2931[9], i2931[10])
  i2930.GameBGColor = new pc.Color(i2931[11], i2931[12], i2931[13], i2931[14])
  i2930.LevelTextColor = new pc.Color(i2931[15], i2931[16], i2931[17], i2931[18])
  i2930.TitleTextColor = new pc.Color(i2931[19], i2931[20], i2931[21], i2931[22])
  i2930.SubBGColor = new pc.Color(i2931[23], i2931[24], i2931[25], i2931[26])
  request.r(i2931[27], i2931[28], 0, i2930, 'time')
  request.r(i2931[29], i2931[30], 0, i2930, 'BGImage')
  request.r(i2931[31], i2931[32], 0, i2930, 'GameBGImage')
  request.r(i2931[33], i2931[34], 0, i2930, 'levelText')
  request.r(i2931[35], i2931[36], 0, i2930, 'titleText')
  request.r(i2931[37], i2931[38], 0, i2930, 'subBG')
  request.r(i2931[39], i2931[40], 0, i2930, 'endCard')
  var i2933 = i2931[41]
  var i2932 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i2933.length; i += 2) {
  request.r(i2933[i + 0], i2933[i + 1], 1, i2932, '')
  }
  i2930.CTA = i2932
  i2930.count = i2931[42]
  return i2930
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i2936 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i2937 = data
  i2936.ambientIntensity = i2937[0]
  i2936.reflectionIntensity = i2937[1]
  i2936.ambientMode = i2937[2]
  i2936.ambientLight = new pc.Color(i2937[3], i2937[4], i2937[5], i2937[6])
  i2936.ambientSkyColor = new pc.Color(i2937[7], i2937[8], i2937[9], i2937[10])
  i2936.ambientGroundColor = new pc.Color(i2937[11], i2937[12], i2937[13], i2937[14])
  i2936.ambientEquatorColor = new pc.Color(i2937[15], i2937[16], i2937[17], i2937[18])
  i2936.fogColor = new pc.Color(i2937[19], i2937[20], i2937[21], i2937[22])
  i2936.fogEndDistance = i2937[23]
  i2936.fogStartDistance = i2937[24]
  i2936.fogDensity = i2937[25]
  i2936.fog = !!i2937[26]
  request.r(i2937[27], i2937[28], 0, i2936, 'skybox')
  i2936.fogMode = i2937[29]
  var i2939 = i2937[30]
  var i2938 = []
  for(var i = 0; i < i2939.length; i += 1) {
    i2938.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i2939[i + 0]) );
  }
  i2936.lightmaps = i2938
  i2936.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i2937[31], i2936.lightProbes)
  i2936.lightmapsMode = i2937[32]
  i2936.mixedBakeMode = i2937[33]
  i2936.environmentLightingMode = i2937[34]
  i2936.ambientProbe = new pc.SphericalHarmonicsL2(i2937[35])
  request.r(i2937[36], i2937[37], 0, i2936, 'customReflection')
  request.r(i2937[38], i2937[39], 0, i2936, 'defaultReflection')
  i2936.defaultReflectionMode = i2937[40]
  i2936.defaultReflectionResolution = i2937[41]
  i2936.sunLightObjectId = i2937[42]
  i2936.pixelLightCount = i2937[43]
  i2936.defaultReflectionHDR = !!i2937[44]
  i2936.hasLightDataAsset = !!i2937[45]
  i2936.hasManualGenerate = !!i2937[46]
  return i2936
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i2942 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i2943 = data
  request.r(i2943[0], i2943[1], 0, i2942, 'lightmapColor')
  request.r(i2943[2], i2943[3], 0, i2942, 'lightmapDirection')
  request.r(i2943[4], i2943[5], 0, i2942, 'shadowMask')
  return i2942
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i2944 = root || new UnityEngine.LightProbes()
  var i2945 = data
  return i2944
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i2952 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i2953 = data
  var i2955 = i2953[0]
  var i2954 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i2955.length; i += 1) {
    i2954.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i2955[i + 0]));
  }
  i2952.ShaderCompilationErrors = i2954
  i2952.name = i2953[1]
  i2952.guid = i2953[2]
  var i2957 = i2953[3]
  var i2956 = []
  for(var i = 0; i < i2957.length; i += 1) {
    i2956.push( i2957[i + 0] );
  }
  i2952.shaderDefinedKeywords = i2956
  var i2959 = i2953[4]
  var i2958 = []
  for(var i = 0; i < i2959.length; i += 1) {
    i2958.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i2959[i + 0]) );
  }
  i2952.passes = i2958
  var i2961 = i2953[5]
  var i2960 = []
  for(var i = 0; i < i2961.length; i += 1) {
    i2960.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i2961[i + 0]) );
  }
  i2952.usePasses = i2960
  var i2963 = i2953[6]
  var i2962 = []
  for(var i = 0; i < i2963.length; i += 1) {
    i2962.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i2963[i + 0]) );
  }
  i2952.defaultParameterValues = i2962
  request.r(i2953[7], i2953[8], 0, i2952, 'unityFallbackShader')
  i2952.readDepth = !!i2953[9]
  i2952.hasDepthOnlyPass = !!i2953[10]
  i2952.isCreatedByShaderGraph = !!i2953[11]
  i2952.disableBatching = !!i2953[12]
  i2952.compiled = !!i2953[13]
  return i2952
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i2966 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i2967 = data
  i2966.shaderName = i2967[0]
  i2966.errorMessage = i2967[1]
  return i2966
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i2970 = root || new pc.UnityShaderPass()
  var i2971 = data
  i2970.id = i2971[0]
  i2970.subShaderIndex = i2971[1]
  i2970.name = i2971[2]
  i2970.passType = i2971[3]
  i2970.grabPassTextureName = i2971[4]
  i2970.usePass = !!i2971[5]
  i2970.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2971[6], i2970.zTest)
  i2970.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2971[7], i2970.zWrite)
  i2970.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2971[8], i2970.culling)
  i2970.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2971[9], i2970.blending)
  i2970.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2971[10], i2970.alphaBlending)
  i2970.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2971[11], i2970.colorWriteMask)
  i2970.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2971[12], i2970.offsetUnits)
  i2970.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2971[13], i2970.offsetFactor)
  i2970.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2971[14], i2970.stencilRef)
  i2970.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2971[15], i2970.stencilReadMask)
  i2970.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2971[16], i2970.stencilWriteMask)
  i2970.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2971[17], i2970.stencilOp)
  i2970.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2971[18], i2970.stencilOpFront)
  i2970.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2971[19], i2970.stencilOpBack)
  var i2973 = i2971[20]
  var i2972 = []
  for(var i = 0; i < i2973.length; i += 1) {
    i2972.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i2973[i + 0]) );
  }
  i2970.tags = i2972
  var i2975 = i2971[21]
  var i2974 = []
  for(var i = 0; i < i2975.length; i += 1) {
    i2974.push( i2975[i + 0] );
  }
  i2970.passDefinedKeywords = i2974
  var i2977 = i2971[22]
  var i2976 = []
  for(var i = 0; i < i2977.length; i += 1) {
    i2976.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i2977[i + 0]) );
  }
  i2970.passDefinedKeywordGroups = i2976
  var i2979 = i2971[23]
  var i2978 = []
  for(var i = 0; i < i2979.length; i += 1) {
    i2978.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2979[i + 0]) );
  }
  i2970.variants = i2978
  var i2981 = i2971[24]
  var i2980 = []
  for(var i = 0; i < i2981.length; i += 1) {
    i2980.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2981[i + 0]) );
  }
  i2970.excludedVariants = i2980
  i2970.hasDepthReader = !!i2971[25]
  return i2970
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i2982 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i2983 = data
  i2982.val = i2983[0]
  i2982.name = i2983[1]
  return i2982
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i2984 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i2985 = data
  i2984.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2985[0], i2984.src)
  i2984.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2985[1], i2984.dst)
  i2984.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2985[2], i2984.op)
  return i2984
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i2986 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i2987 = data
  i2986.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2987[0], i2986.pass)
  i2986.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2987[1], i2986.fail)
  i2986.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2987[2], i2986.zFail)
  i2986.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2987[3], i2986.comp)
  return i2986
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i2990 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i2991 = data
  i2990.name = i2991[0]
  i2990.value = i2991[1]
  return i2990
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i2994 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i2995 = data
  var i2997 = i2995[0]
  var i2996 = []
  for(var i = 0; i < i2997.length; i += 1) {
    i2996.push( i2997[i + 0] );
  }
  i2994.keywords = i2996
  i2994.hasDiscard = !!i2995[1]
  return i2994
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i3000 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i3001 = data
  i3000.passId = i3001[0]
  i3000.subShaderIndex = i3001[1]
  var i3003 = i3001[2]
  var i3002 = []
  for(var i = 0; i < i3003.length; i += 1) {
    i3002.push( i3003[i + 0] );
  }
  i3000.keywords = i3002
  i3000.vertexProgram = i3001[3]
  i3000.fragmentProgram = i3001[4]
  i3000.exportedForWebGl2 = !!i3001[5]
  i3000.readDepth = !!i3001[6]
  return i3000
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i3006 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i3007 = data
  request.r(i3007[0], i3007[1], 0, i3006, 'shader')
  i3006.pass = i3007[2]
  return i3006
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i3010 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i3011 = data
  i3010.name = i3011[0]
  i3010.type = i3011[1]
  i3010.value = new pc.Vec4( i3011[2], i3011[3], i3011[4], i3011[5] )
  i3010.textureValue = i3011[6]
  i3010.shaderPropertyFlag = i3011[7]
  return i3010
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i3012 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i3013 = data
  i3012.name = i3013[0]
  request.r(i3013[1], i3013[2], 0, i3012, 'texture')
  i3012.aabb = i3013[3]
  i3012.vertices = i3013[4]
  i3012.triangles = i3013[5]
  i3012.textureRect = UnityEngine.Rect.MinMaxRect(i3013[6], i3013[7], i3013[8], i3013[9])
  i3012.packedRect = UnityEngine.Rect.MinMaxRect(i3013[10], i3013[11], i3013[12], i3013[13])
  i3012.border = new pc.Vec4( i3013[14], i3013[15], i3013[16], i3013[17] )
  i3012.transparency = i3013[18]
  i3012.bounds = i3013[19]
  i3012.pixelsPerUnit = i3013[20]
  i3012.textureWidth = i3013[21]
  i3012.textureHeight = i3013[22]
  i3012.nativeSize = new pc.Vec2( i3013[23], i3013[24] )
  i3012.pivot = new pc.Vec2( i3013[25], i3013[26] )
  i3012.textureRectOffset = new pc.Vec2( i3013[27], i3013[28] )
  return i3012
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i3014 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i3015 = data
  i3014.name = i3015[0]
  return i3014
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i3016 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i3017 = data
  i3016.name = i3017[0]
  i3016.ascent = i3017[1]
  i3016.originalLineHeight = i3017[2]
  i3016.fontSize = i3017[3]
  var i3019 = i3017[4]
  var i3018 = []
  for(var i = 0; i < i3019.length; i += 1) {
    i3018.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i3019[i + 0]) );
  }
  i3016.characterInfo = i3018
  request.r(i3017[5], i3017[6], 0, i3016, 'texture')
  i3016.originalFontSize = i3017[7]
  return i3016
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i3022 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i3023 = data
  i3022.index = i3023[0]
  i3022.advance = i3023[1]
  i3022.bearing = i3023[2]
  i3022.glyphWidth = i3023[3]
  i3022.glyphHeight = i3023[4]
  i3022.minX = i3023[5]
  i3022.maxX = i3023[6]
  i3022.minY = i3023[7]
  i3022.maxY = i3023[8]
  i3022.uvBottomLeftX = i3023[9]
  i3022.uvBottomLeftY = i3023[10]
  i3022.uvBottomRightX = i3023[11]
  i3022.uvBottomRightY = i3023[12]
  i3022.uvTopLeftX = i3023[13]
  i3022.uvTopLeftY = i3023[14]
  i3022.uvTopRightX = i3023[15]
  i3022.uvTopRightY = i3023[16]
  return i3022
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i3024 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i3025 = data
  i3024.name = i3025[0]
  i3024.bytes64 = i3025[1]
  i3024.data = i3025[2]
  return i3024
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i3026 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i3027 = data
  var i3029 = i3027[0]
  var i3028 = []
  for(var i = 0; i < i3029.length; i += 2) {
  request.r(i3029[i + 0], i3029[i + 1], 2, i3028, '')
  }
  i3026.atlasAssets = i3028
  i3026.scale = i3027[1]
  request.r(i3027[2], i3027[3], 0, i3026, 'skeletonJSON')
  i3026.isUpgradingBlendModeMaterials = !!i3027[4]
  i3026.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i3027[5], i3026.blendModeMaterials)
  var i3031 = i3027[6]
  var i3030 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i3031.length; i += 2) {
  request.r(i3031[i + 0], i3031[i + 1], 1, i3030, '')
  }
  i3026.skeletonDataModifiers = i3030
  var i3033 = i3027[7]
  var i3032 = []
  for(var i = 0; i < i3033.length; i += 1) {
    i3032.push( i3033[i + 0] );
  }
  i3026.fromAnimation = i3032
  var i3035 = i3027[8]
  var i3034 = []
  for(var i = 0; i < i3035.length; i += 1) {
    i3034.push( i3035[i + 0] );
  }
  i3026.toAnimation = i3034
  i3026.duration = i3027[9]
  i3026.defaultMix = i3027[10]
  request.r(i3027[11], i3027[12], 0, i3026, 'controller')
  return i3026
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i3038 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i3039 = data
  i3038.applyAdditiveMaterial = !!i3039[0]
  var i3041 = i3039[1]
  var i3040 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i3041.length; i += 1) {
    i3040.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i3041[i + 0]));
  }
  i3038.additiveMaterials = i3040
  var i3043 = i3039[2]
  var i3042 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i3043.length; i += 1) {
    i3042.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i3043[i + 0]));
  }
  i3038.multiplyMaterials = i3042
  var i3045 = i3039[3]
  var i3044 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i3045.length; i += 1) {
    i3044.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i3045[i + 0]));
  }
  i3038.screenMaterials = i3044
  i3038.requiresBlendModeMaterials = !!i3039[4]
  return i3038
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i3048 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i3049 = data
  i3048.pageName = i3049[0]
  request.r(i3049[1], i3049[2], 0, i3048, 'material')
  return i3048
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i3052 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i3053 = data
  request.r(i3053[0], i3053[1], 0, i3052, 'atlasFile')
  var i3055 = i3053[2]
  var i3054 = []
  for(var i = 0; i < i3055.length; i += 2) {
  request.r(i3055[i + 0], i3055[i + 1], 2, i3054, '')
  }
  i3052.materials = i3054
  i3052.textureLoadingMode = i3053[3]
  request.r(i3053[4], i3053[5], 0, i3052, 'onDemandTextureLoader')
  return i3052
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i3058 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i3059 = data
  i3058.useSafeMode = !!i3059[0]
  i3058.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i3059[1], i3058.safeModeOptions)
  i3058.timeScale = i3059[2]
  i3058.unscaledTimeScale = i3059[3]
  i3058.useSmoothDeltaTime = !!i3059[4]
  i3058.maxSmoothUnscaledTime = i3059[5]
  i3058.rewindCallbackMode = i3059[6]
  i3058.showUnityEditorReport = !!i3059[7]
  i3058.logBehaviour = i3059[8]
  i3058.drawGizmos = !!i3059[9]
  i3058.defaultRecyclable = !!i3059[10]
  i3058.defaultAutoPlay = i3059[11]
  i3058.defaultUpdateType = i3059[12]
  i3058.defaultTimeScaleIndependent = !!i3059[13]
  i3058.defaultEaseType = i3059[14]
  i3058.defaultEaseOvershootOrAmplitude = i3059[15]
  i3058.defaultEasePeriod = i3059[16]
  i3058.defaultAutoKill = !!i3059[17]
  i3058.defaultLoopType = i3059[18]
  i3058.debugMode = !!i3059[19]
  i3058.debugStoreTargetId = !!i3059[20]
  i3058.showPreviewPanel = !!i3059[21]
  i3058.storeSettingsLocation = i3059[22]
  i3058.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i3059[23], i3058.modules)
  i3058.createASMDEF = !!i3059[24]
  i3058.showPlayingTweens = !!i3059[25]
  i3058.showPausedTweens = !!i3059[26]
  return i3058
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i3060 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i3061 = data
  i3060.logBehaviour = i3061[0]
  i3060.nestedTweenFailureBehaviour = i3061[1]
  return i3060
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i3062 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i3063 = data
  i3062.showPanel = !!i3063[0]
  i3062.audioEnabled = !!i3063[1]
  i3062.physicsEnabled = !!i3063[2]
  i3062.physics2DEnabled = !!i3063[3]
  i3062.spriteEnabled = !!i3063[4]
  i3062.uiEnabled = !!i3063[5]
  i3062.textMeshProEnabled = !!i3063[6]
  i3062.tk2DEnabled = !!i3063[7]
  i3062.deAudioEnabled = !!i3063[8]
  i3062.deUnityExtendedEnabled = !!i3063[9]
  i3062.epoOutlineEnabled = !!i3063[10]
  return i3062
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i3064 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i3065 = data
  var i3067 = i3065[0]
  var i3066 = []
  for(var i = 0; i < i3067.length; i += 1) {
    i3066.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i3067[i + 0]) );
  }
  i3064.files = i3066
  i3064.componentToPrefabIds = i3065[1]
  return i3064
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i3070 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i3071 = data
  i3070.path = i3071[0]
  request.r(i3071[1], i3071[2], 0, i3070, 'unityObject')
  return i3070
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i3072 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i3073 = data
  var i3075 = i3073[0]
  var i3074 = []
  for(var i = 0; i < i3075.length; i += 1) {
    i3074.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i3075[i + 0]) );
  }
  i3072.scriptsExecutionOrder = i3074
  var i3077 = i3073[1]
  var i3076 = []
  for(var i = 0; i < i3077.length; i += 1) {
    i3076.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i3077[i + 0]) );
  }
  i3072.sortingLayers = i3076
  var i3079 = i3073[2]
  var i3078 = []
  for(var i = 0; i < i3079.length; i += 1) {
    i3078.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i3079[i + 0]) );
  }
  i3072.cullingLayers = i3078
  i3072.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i3073[3], i3072.timeSettings)
  i3072.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i3073[4], i3072.physicsSettings)
  i3072.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i3073[5], i3072.physics2DSettings)
  i3072.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i3073[6], i3072.qualitySettings)
  i3072.enableRealtimeShadows = !!i3073[7]
  i3072.enableAutoInstancing = !!i3073[8]
  i3072.enableStaticBatching = !!i3073[9]
  i3072.enableDynamicBatching = !!i3073[10]
  i3072.usePreservativeDynamicBatching = !!i3073[11]
  i3072.lightmapEncodingQuality = i3073[12]
  i3072.desiredColorSpace = i3073[13]
  var i3081 = i3073[14]
  var i3080 = []
  for(var i = 0; i < i3081.length; i += 1) {
    i3080.push( i3081[i + 0] );
  }
  i3072.allTags = i3080
  return i3072
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i3084 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i3085 = data
  i3084.name = i3085[0]
  i3084.value = i3085[1]
  return i3084
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i3088 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i3089 = data
  i3088.id = i3089[0]
  i3088.name = i3089[1]
  i3088.value = i3089[2]
  return i3088
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i3092 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i3093 = data
  i3092.id = i3093[0]
  i3092.name = i3093[1]
  return i3092
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i3094 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i3095 = data
  i3094.fixedDeltaTime = i3095[0]
  i3094.maximumDeltaTime = i3095[1]
  i3094.timeScale = i3095[2]
  i3094.maximumParticleTimestep = i3095[3]
  return i3094
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i3096 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i3097 = data
  i3096.gravity = new pc.Vec3( i3097[0], i3097[1], i3097[2] )
  i3096.defaultSolverIterations = i3097[3]
  i3096.bounceThreshold = i3097[4]
  i3096.autoSyncTransforms = !!i3097[5]
  i3096.autoSimulation = !!i3097[6]
  var i3099 = i3097[7]
  var i3098 = []
  for(var i = 0; i < i3099.length; i += 1) {
    i3098.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i3099[i + 0]) );
  }
  i3096.collisionMatrix = i3098
  return i3096
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i3102 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i3103 = data
  i3102.enabled = !!i3103[0]
  i3102.layerId = i3103[1]
  i3102.otherLayerId = i3103[2]
  return i3102
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i3104 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i3105 = data
  request.r(i3105[0], i3105[1], 0, i3104, 'material')
  i3104.gravity = new pc.Vec2( i3105[2], i3105[3] )
  i3104.positionIterations = i3105[4]
  i3104.velocityIterations = i3105[5]
  i3104.velocityThreshold = i3105[6]
  i3104.maxLinearCorrection = i3105[7]
  i3104.maxAngularCorrection = i3105[8]
  i3104.maxTranslationSpeed = i3105[9]
  i3104.maxRotationSpeed = i3105[10]
  i3104.baumgarteScale = i3105[11]
  i3104.baumgarteTOIScale = i3105[12]
  i3104.timeToSleep = i3105[13]
  i3104.linearSleepTolerance = i3105[14]
  i3104.angularSleepTolerance = i3105[15]
  i3104.defaultContactOffset = i3105[16]
  i3104.autoSimulation = !!i3105[17]
  i3104.queriesHitTriggers = !!i3105[18]
  i3104.queriesStartInColliders = !!i3105[19]
  i3104.callbacksOnDisable = !!i3105[20]
  i3104.reuseCollisionCallbacks = !!i3105[21]
  i3104.autoSyncTransforms = !!i3105[22]
  var i3107 = i3105[23]
  var i3106 = []
  for(var i = 0; i < i3107.length; i += 1) {
    i3106.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i3107[i + 0]) );
  }
  i3104.collisionMatrix = i3106
  return i3104
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i3110 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i3111 = data
  i3110.enabled = !!i3111[0]
  i3110.layerId = i3111[1]
  i3110.otherLayerId = i3111[2]
  return i3110
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i3112 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i3113 = data
  var i3115 = i3113[0]
  var i3114 = []
  for(var i = 0; i < i3115.length; i += 1) {
    i3114.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i3115[i + 0]) );
  }
  i3112.qualityLevels = i3114
  var i3117 = i3113[1]
  var i3116 = []
  for(var i = 0; i < i3117.length; i += 1) {
    i3116.push( i3117[i + 0] );
  }
  i3112.names = i3116
  i3112.shadows = i3113[2]
  i3112.anisotropicFiltering = i3113[3]
  i3112.antiAliasing = i3113[4]
  i3112.lodBias = i3113[5]
  i3112.shadowCascades = i3113[6]
  i3112.shadowDistance = i3113[7]
  i3112.shadowmaskMode = i3113[8]
  i3112.shadowProjection = i3113[9]
  i3112.shadowResolution = i3113[10]
  i3112.softParticles = !!i3113[11]
  i3112.softVegetation = !!i3113[12]
  i3112.activeColorSpace = i3113[13]
  i3112.desiredColorSpace = i3113[14]
  i3112.masterTextureLimit = i3113[15]
  i3112.maxQueuedFrames = i3113[16]
  i3112.particleRaycastBudget = i3113[17]
  i3112.pixelLightCount = i3113[18]
  i3112.realtimeReflectionProbes = !!i3113[19]
  i3112.shadowCascade2Split = i3113[20]
  i3112.shadowCascade4Split = new pc.Vec3( i3113[21], i3113[22], i3113[23] )
  i3112.streamingMipmapsActive = !!i3113[24]
  i3112.vSyncCount = i3113[25]
  i3112.asyncUploadBufferSize = i3113[26]
  i3112.asyncUploadTimeSlice = i3113[27]
  i3112.billboardsFaceCameraPosition = !!i3113[28]
  i3112.shadowNearPlaneOffset = i3113[29]
  i3112.streamingMipmapsMemoryBudget = i3113[30]
  i3112.maximumLODLevel = i3113[31]
  i3112.streamingMipmapsAddAllCameras = !!i3113[32]
  i3112.streamingMipmapsMaxLevelReduction = i3113[33]
  i3112.streamingMipmapsRenderersPerFrame = i3113[34]
  i3112.resolutionScalingFixedDPIFactor = i3113[35]
  i3112.streamingMipmapsMaxFileIORequests = i3113[36]
  i3112.currentQualityLevel = i3113[37]
  return i3112
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"36":[37],"38":[37],"39":[37],"40":[37],"41":[37],"42":[37],"43":[44],"45":[2],"46":[47],"48":[47],"49":[47],"50":[47],"51":[47],"52":[47],"53":[54],"55":[54],"56":[54],"57":[54],"58":[54],"59":[54],"60":[54],"61":[54],"62":[54],"63":[54],"64":[54],"65":[54],"66":[54],"67":[2],"68":[69],"70":[71],"72":[71],"8":[7],"73":[20],"74":[75],"76":[7],"77":[11,7],"78":[69],"20":[11,7],"79":[80,69],"81":[69],"82":[69,83],"84":[47],"85":[54],"86":[75],"87":[88],"89":[90],"91":[2],"92":[93],"94":[7],"95":[69,7],"96":[7,11],"97":[7],"98":[11,7],"99":[69],"100":[11,7],"101":[7],"102":[103],"104":[103],"105":[103],"106":[7],"107":[7],"10":[8],"12":[11,7],"108":[7],"9":[8],"109":[7],"110":[7],"111":[7],"112":[7],"113":[7],"114":[7],"115":[7],"17":[7],"116":[7],"117":[11,7],"118":[7],"119":[7],"120":[7],"16":[7],"13":[11,7],"121":[7],"122":[5],"123":[5],"6":[5],"124":[5],"125":[2],"126":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","UnityEngine.MonoBehaviour","StallGameController","Spine.Unity.SkeletonGraphic","UnityEngine.GameObject","UnityEngine.AudioClip","UnityEngine.UI.Button","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","UnityEngine.CanvasGroup","DG.Tweening.DOTweenAnimation","UnityEngine.AudioSource","LayoutController","AudioController","UnityEngine.Transform","LunaController","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonSubmeshGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonRenderer","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "08/04/2026 10:21:04";

Deserializers.lunaDaysRunning = "147.9";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_HuyNQ_TPBT_V06_NgocNDL";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1950";

Deserializers.runtimeAnalysisExcludedMethodsCount = "5003";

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

Deserializers.buildID = "5db35bb9-c99d-4e09-8e0a-51e09bd033cd";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

