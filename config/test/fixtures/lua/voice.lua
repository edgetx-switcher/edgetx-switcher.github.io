-- Test script: announcements of every usual kind, on switches and logical switches of the test model.
local DIR = "/SOUNDS/fr/"
local HOLD = 50                       -- 0.5 s: a position is said once it is steady

local function pos(name)              -- 1 up, 2 middle, 3 down
  local v = getValue(name)
  return v < -512 and 1 or v > 512 and 3 or 2
end
local function say(name)
  if pos("sc") ~= 2 then playFile(DIR .. name .. ".wav") end      -- SC in the middle: silent
end
local function ls(n) return getLogicalSwitchValue(n - 1) end

local edges = {
  { function() return ls(7) end, "tortue_a", "tortue_d" },
  { function() return ls(9) end, "armed", "disarm" },
  { function() return pos("sc") == 3 end, "buzact" },
  { function() return ls(18) end, "airmoff", "airmon" },
  { function() return ls(19) end, "pitmodon", "pitmodof" },
  { function() return pos("se") == 3 and pos("sf") == 3 and not ls(16) and not ls(9) end, "thralert" },
}
local steady = {
  { src = "sa", snd = { "mdv_angl", "mdv_horz", "mdv_acro" } },
  { src = "sd", snd = { "osd1", "osd2", "osd3" } },
}
local was = {}

local function run()
  local now = getTime()
  for i, e in ipairs(edges) do
    local v = e[1]()
    if was[i] ~= nil and v ~= was[i] then
      local s = v and e[2] or e[3]
      if s then say(s) end
    end
    was[i] = v
  end
  for _, g in ipairs(steady) do
    local p = pos(g.src)
    if not g.pos then g.pos, g.done = p, true end
    if p ~= g.pos then g.pos, g.t, g.done = p, now, false end
    if not g.done and now - g.t >= HOLD then
      g.done = true
      say(g.snd[p])
    end
  end
end

return { run = run }
