class_name Tracks
static func beach() -> Dictionary:
	return { id = "beach", name = "Sunburn Bay", g = 22.0, hw = 8.5, sea = 0.0,
		pts = [Vector3(-160, 62, 3), Vector3(-80, 96, 2.2), Vector3(10, 106, 2), Vector3(95, 88, 2.4), Vector3(170, 92, 4), Vector3(208, 38, 8), Vector3(165, -12, 10), Vector3(95, -18, 8), Vector3(58, -72, 12), Vector3(108, -130, 18), Vector3(58, -188, 20), Vector3(-30, -168, 16), Vector3(-75, -100, 12), Vector3(-150, -108, 10), Vector3(-216, -58, 8), Vector3(-216, 14, 5)],
		nat = func(x: float, z: float) -> float: return 6.0 + World.fbm(x * .011, z * .011, 4, 3) * 16.0 - smoothstep(88.0, 150.0, z + World.noise(x * .02, 0, 9) * 14.0) * 16.0,
		ramps = [[.36, 10.0, 2.2, 0.0, 11.0], [.66, 10.0, 2.4, 0.0, 11.0]], boosts = [[.055, 0.0], [.5, -3.0], [.86, 3.0]],
		patches = [[.115, -4.0, 5.0, World.WATER], [.2, 4.0, 5.0, World.WATER], [.42, 5.0, 4.5, World.MUD], [.74, -4.0, 5.0, World.MUD], [.93, 3.0, 4.5, World.WATER]],
		rocks = [[.03, 12.0, 2.0], [.09, -12.0, 1.8], [.27, 6.5, 1.5], [.33, -7.0, 1.6], [.45, -6.5, 1.5], [.57, 7.0, 1.7], [.7, 12.0, 2.0], [.79, 6.5, 1.5], [.9, -7.0, 1.6]] }
